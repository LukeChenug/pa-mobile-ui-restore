import { http } from './index';
const basePrefix = '';

export const sendRecording = async (data: object) => {
  // return http({
  //   method: 'post',
  //   url: `${basePrefix}/omniasst-voice/v0/voice`,
  //   ...data,
  // });
  // 阻塞3秒 返回data {voiceid:"123"}
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        voiceId: '123',
      });
    }, 3000);
  });
};

export const getVoiceList = async (data: object) => {
  // return http({
  //   method: 'get',
  //   url: `${basePrefix}/omniasst-management/api/v0/voice/profile`,
  //   ...data,
  // });
  // 阻塞3秒返回 {
  //   resCode: '200',
  //   resMessage: 'Success',
  //   resContent: {
  //     id: 1,
  //     userId: 'user123',
  //     voiceId: 'voice_abc123',
  //     voiceName: '我的音色',
  //     provider: 'hojo',
  //     createdAt: '2025-01-07T10:30:00',
  //     updatedAt: '2025-01-07T10:30:00',
  //   },
  // }
  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve({
  //       resCode: '200',
  //       resMessage: 'Success',
  //       resContent: {
  //         id: 1,
  //         userId: 'user123',
  //         voiceId: 'voice_abc123',
  //         voiceName: '我的音色',
  //         provider: 'hojo',
  //         createdAt: '2025-01-07T10:30:00',
  //         updatedAt: '2025-01-07T10:30:00',
  //       },
  //     });
  //   }, 1000);
  // });
  //  返回没有数据 resContent 是 {}
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        resCode: '200',
        resMessage: 'Success',
        resContent: {},
      });
    }, 1000);
  });
};
