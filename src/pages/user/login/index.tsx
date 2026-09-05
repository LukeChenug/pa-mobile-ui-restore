import React, { useEffect, useRef, useState } from 'react';
import { history } from 'ice';
import { Input, Button, Checkbox, message } from 'antd';
import { Dialog as MobileDialog } from 'antd-mobile';

import s from './index.module.less';
import { getOssUriPrefix, phoneRegex } from '@/config';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import HojoHeader from '@/components/ui/HojoHeader';
import { msgSend, userInfoGet, userLogin } from '@/utils/api/user';
import showHojoMessage from '@/components/ui/HojoMessage';
import { useUser } from '@/hooks/useUser';
import envConfig from '@/config/env';
import { getDeviceId } from '@/utils/dsbridge';
import { generateUID } from '@/utils';
import { getCurrentUserAvatar } from '@/utils/api/chat';
import { useDSBridge } from '@/hooks/useDSBridge';

// 默认头像配置
const defaultChatAvatar = {
  name: '小助理',
  avatarId: 'default',
  avatarKey: 'HOJO_O_1',
};

interface ILoginProps {}

type TLoginStep = 'welcome' | 'phone' | 'otp';

export function pageConfig() {
  return {
    title: '登录',
  };
}

const Login: React.FC<ILoginProps> = () => {
  const otpRef = useRef<any>(null);

  const { requestDeviceBind } = useDSBridge();
  const { updateUserInfo, clearUserInfo } = useUser();
  const [currentStep, setCurrentStep] = useState<TLoginStep>('welcome');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpValue, setOtpValue] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // 获取本地存储的形象信息
  const [chatAvatar, setChatAvatar] = useState<any>(() => {
    try {
      const storedAvatar = localStorage.getItem('OmniAgentAvatar');
      return storedAvatar ? JSON.parse(storedAvatar) : defaultChatAvatar;
    } catch (error) {
      return defaultChatAvatar;
    }
  });

  // 获取验证码
  const handleGetOtp = async (passAgreed = false) => {
    if (!agreed && !passAgreed) {
      dialogAgreement('sendMsg');
      return;
    }

    if (!phoneNumber || !phoneRegex.test(phoneNumber)) {
      showHojoMessage({ content: '请输入正确的11位手机号' });
      return;
    }

    if (isLoading) return;
    setIsLoading(true);

    const res = await msgSend({
      params: {
        userMobile: phoneNumber,
        mobileCaptchaType: 'CREATE_USER_TOKEN',
      },
    });
    setIsLoading(false);
    console.log('获取验证码', res);

    // setCurrentStep('otp');
    // startCountdown();

    if (res?.data?.resCode === 'OK') {
      setCurrentStep('otp');
      startCountdown();
    } else {
      showHojoMessage({ content: res?.data?.resMessage || '验证码发送失败，请稍后再试' });
    }
  };

  // 倒计时
  const startCountdown = () => {
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // 重新发送验证码
  const handleResendOtp = () => {
    if (countdown > 0) return;
    handleGetOtp(true);
  };

  // 验证码登录
  const handleOtpLogin = async () => {
    if (otpValue.length !== 6) {
      message.error('请输入6位验证码');
      return;
    }

    if (isLoading) return;
    setIsLoading(true);

    const res = await userLogin({
      params: {
        // businessType: 1,
        platformType: 4,
      },
      opts: { userMobile: phoneNumber, mobileCaptcha: otpValue },
    });

    console.log('userLogin', res);
    if (res?.data?.resContent?.userId) {
      let deviceId = '';
      try {
        const deviceRes = await getDeviceId();
        deviceId = deviceRes.deviceId || generateUID();
      } catch (error) {
        deviceId = generateUID();
      }
      const token = { ...res?.data?.resContent, deviceId: deviceId };
      const userRes = await userInfoGet({
        opts: { userId: token.userId },
        headers: {
          'X-User-Id': token.userId,
          'X-User-Token': token.userToken,
          'X-Platform-Type': 4,
        },
      });
      // 获取当前用户形象
      const avatarRes = await getCurrentUserAvatar({
        headers: {
          'X-User-Id': token.userId,
          'X-User-Token': token.userToken,
          'X-Platform-Type': 4,
        },
      });

      setIsLoading(false);
      if (userRes?.data?.resCode === 'OK') {
        // 登录成功
        const userInfoData = { ...userRes?.data?.resContent, userToken: token?.userToken };

        // 如果成功获取到形象信息，添加到用户信息中
        if (avatarRes?.data?.resCode === 'OK' && avatarRes?.data?.resContent) {
          userInfoData.chatAvatar = avatarRes?.data?.resContent;
          // 更新本地chatAvatar状态
          setChatAvatar(avatarRes?.data?.resContent);
        }

        updateUserInfo(userInfoData);
        localStorage.setItem('OmniUserToken', JSON.stringify(token));

        requestDeviceBind({
          uid: token.userId || '',
        });

        setTimeout(() => {
          history?.push('/');
        }, 100);
      } else {
        showHojoMessage({ content: res?.data?.resMessage || '登录失败' });
      }
    } else {
      setIsLoading(false);
      setOtpValue('');
      setTimeout(() => {
        otpRef.current?.focus();
      }, 0);
      showHojoMessage({ content: res?.data?.resMessage || '验证码错误' });
    }
  };

  // 返回上一步
  const handleBack = () => {
    if (currentStep === 'phone') {
      setCurrentStep('welcome');
    } else if (currentStep === 'otp') {
      setCurrentStep('phone');
    }
  };

  const dialogAgreement = (type: string) => {
    MobileDialog.show({
      title: '用户协议和隐私政策',
      content: '已阅读同意《用户协议》和《隐私政策》',
      closeOnMaskClick: true,
      closeOnAction: true,
      actions: [
        [
          { text: <span style={{ color: '#333' }}>取消</span>, key: 'cancel' },
          {
            text: '同意并继续',
            key: 'confirm',
            onClick: () => {
              console.log('Confirmed');
              setAgreed(true);
              switch (type) {
                case 'phoneLogin':
                  setCurrentStep('phone');
                  break;
                case 'sendMsg':
                  handleGetOtp(true);
                  break;
                default:
                  break;
              }
            },
          },
        ],
      ],
    });
  };

  const toPhoneLogin = () => {
    if (!agreed) {
      console.log('请先同意用户协议和隐私政策');
      dialogAgreement('phoneLogin');
      return;
    }
    setCurrentStep('phone');
  };

  useEffect(() => {
    if (otpValue.length === 6) {
      handleOtpLogin();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpValue]);

  useEffect(() => {
    // 清理登录状态
    clearUserInfo();
    localStorage.removeItem('OmniUserToken');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const AgreeText = () => {
    return (
      <div className={s.agreement}>
        <Checkbox className={s.customCheckbox} checked={agreed} onChange={(e) => setAgreed(e.target.checked)}>
          已阅读同意{' '}
        </Checkbox>
        <span
          onClick={() => {
            history?.push('/agreement/user');
            // window.open('/omni/agreement/user', '_self');
          }}
        >
          《用户协议》
        </span>{' '}
        和{' '}
        <span
          onClick={() => {
            history?.push('/agreement/privacy');
            // window.open('/omni/agreement/privacy', '_self');
          }}
        >
          《隐私政策》
        </span>
      </div>
    );
  };

  // 欢迎页面
  const renderWelcomePage = () => {
    const avatarName = chatAvatar?.name;
    const avatarKey = chatAvatar?.avatarKey;

    return (
      <div className={s.welcomePage}>
        <div className={s.avatarContainer}>
          <div className={s.avatar}>
            <img src={`${getOssUriPrefix()}/assets/img/pa/avatar/${avatarKey}/login.png`} alt={avatarName} />
          </div>
        </div>

        <div className={s.greeting}>"你好呀，我是{avatarName}，你的专属助理"</div>

        <div className={s.loginButtonContainer}>
          <Button type="primary" size="large" onClick={toPhoneLogin} className={s.phoneLoginBtn}>
            <div style={{ marginLeft: -6, display: 'flex' }}>
              <HojoRemoteSvgIcon
                url={`${getOssUriPrefix()}/assets/img/pa/iphone-green.svg`}
                style={{ fontSize: 24, paddingRight: 6 }}
              />
              手机号码登录
            </div>
          </Button>
        </div>

        <AgreeText />
      </div>
    );
  };

  // 手机号输入页面
  const renderPhonePage = () => (
    <div className={s.phonePage}>
      <HojoHeader onBack={handleBack} />
      <div className={s.title}>手机号登录</div>

      <div className={s.phoneInput}>
        <Input
          placeholder="请输入手机号"
          value={phoneNumber}
          onChange={(e) => {
            // setPhoneNumber(e.target.value);
            setPhoneNumber(e.target.value.replace(/\D/g, ''));
          }}
          maxLength={11}
          className={s.input}
        />
      </div>

      <div className={s.getOtpButton}>
        <Button
          type="primary"
          size="large"
          onClick={() => {
            handleGetOtp();
          }}
          disabled={phoneNumber?.trim()?.length !== 11 || isLoading}
          className={s.phoneLoginBtn}
        >
          获取验证码
        </Button>
      </div>

      {/* <AgreeText /> */}
    </div>
  );

  // 验证码输入页面
  const renderOtpPage = () => (
    <div className={s.otpPage}>
      <HojoHeader onBack={handleBack} />

      <div className={s.otpTip}>验证码已发送至</div>

      <div className={s.phoneDisplay}>{phoneNumber}</div>

      <div className={s.otpInput}>
        <Input.OTP ref={otpRef} length={6} value={otpValue} onChange={setOtpValue} className={s.otp} />
      </div>

      <div className={s.resendContainer}>
        <Button type="link" onClick={handleResendOtp} disabled={countdown > 0 || isLoading} className={s.resendBtn}>
          {countdown > 0 ? `${countdown}秒后重新发送 >` : '重新发送 >'}
        </Button>
      </div>
    </div>
  );

  return (
    <div className={s.loginContainer}>
      {currentStep === 'welcome' && renderWelcomePage()}
      {currentStep === 'phone' && renderPhonePage()}
      {currentStep === 'otp' && renderOtpPage()}

      {['daily', 'local'].includes(envConfig?.env || '') && currentStep === 'welcome' && (
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', padding: '0 20px 50px' }}>
          <span
            onClick={() => {
              history?.push('/demos/font');
            }}
          >
            字体演示
          </span>
          <span
            onClick={() => {
              history?.push('/agreement/privacy');
            }}
          >
            隐私政策
          </span>
          <span
            onClick={() => {
              history?.push('/agreement/user');
            }}
          >
            用户协议
          </span>
        </div>
      )}
    </div>
  );
};

export default Login;
