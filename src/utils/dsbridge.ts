import useAudioRecordStore, { EAudioRecordStatus } from '@/store/useAudioRecordStore';

export type PermissionType =
  | 'permission.record.audio' // 麦克风权限
  | 'permission.camera' // 相机权限
  | 'permission.media.images' // 相册权限
  | 'permission.location' // 获取位置权限
  | 'permission.notifications' // 通知权限
  | '' // 剪切板权限
  | string; // 允许其他权限

// 权限请求参数
export interface IPermissionRequestParams {
  permission: PermissionType;
  toSettings: boolean; // true跳转设置页面，false不跳转
  [key: string]: any; // 允许其他自定义参数
}

// 权限请求响应
export interface IPermissionResponse {
  permission: PermissionType;
  granted: boolean;
}

export interface IPayRequestParams {
  type: number;
  orderInfo: string;
}

export interface IDeviceBindRequestParams {
  uid: string;
}

export interface ILoginRequestParams {
  uid: string;
}

export interface ILogoutRequestParams {
  uid: string;
}

// 权限请求响应
export interface IPayResponse {
  code: number;
  type: number;
  message: string;
}

export interface IMapNavigateRequestParams {
  type: number;
  name: string;
  longitude?: number; // 经度
  latitude?: number; // 纬度
}

// 权限请求响应
export interface IMapNavigateResponse {
  code?: number;
  type?: number;
  message?: string;
  params?: {
    code: number;
    message: string;
  };
  action?: string;
}

// 位置信息响应
export interface ILocationResponse {
  longitude: number; // 经度
  latitude: number; // 纬度
}

// 音乐列表操作请求参数
export interface IMusicListRequestParams {
  type: 'music' | 'podcast';
  list: any[]; // 音乐列表
}

// 音乐列表操作响应
export interface IMusicListResponse {
  code: number;
  message: string;
}

// 通用API请求参数接口
export interface IApiRequestParams {
  action: string;
  params?: any;
  [key: string]: any;
}

// 通用API响应接口
export interface IApiResponse {
  action: string;
  params?: any;
  success?: boolean;
  message?: string;
  [key: string]: any;
}

// DSBridge全局声明
declare global {
  interface Window {
    dsBridge: {
      call: (method: string, arg?: any, callback?: (response: any) => void) => any;
      register: (methodName: string, handler: Function | object) => void;
      registerAsyn: (methodName: string, handler: Function | object) => void;
      hasNativeMethod: (handlerName: string, type?: 'all' | 'syn' | 'asyn') => boolean;
      disableJavascriptDialogBlock: (disable?: boolean) => void;
    };
  }
}

// 获取dsBridge实例
const getDSBridge = () => {
  if (typeof window !== 'undefined' && window.dsBridge) {
    return window.dsBridge;
  }
  throw new Error('DSBridge not found. Please ensure DSBridge is properly initialized.');
};

/**
 * 通用权限请求方法
 * @param params 权限请求参数
 * @returns Promise<PermissionResponse>
 */
export const requestPermission = (params: IPermissionRequestParams): Promise<IPermissionResponse> => {
  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      // 构造请求数据
      const requestData = {
        action: 'action.permission.check.request',
        params: params,
      };

      // 使用DSBridge调用Native方法
      dsBridge.call(
        'Js2JavaApi.actionFromWebAsync', // 方法名
        requestData, // 参数
        (response: any) => {
          console.log('权限请求原始响应:', response);

          try {
            // 解析响应数据
            let responseData;
            if (typeof response === 'string') {
              responseData = JSON.parse(response)?.responseData || JSON.parse(response);
            } else {
              responseData = response?.responseData || response;
            }

            console.log('权限请求解析后响应:', responseData);

            // 根据Native协议，检查action和params
            if (responseData?.action === 'action.permission.check.response' && responseData?.params) {
              resolve(responseData.params);
            } else {
              reject(new Error(`权限请求失败: ${JSON.stringify(responseData)}`));
            }
          } catch (error) {
            console.error('权限请求响应解析失败:', error);
            reject(new Error('权限请求响应解析失败'));
          }
        },
      );

      // 设置超时
      setTimeout(() => {
        reject(new Error('权限请求超时'));
      }, 10000);
    } catch (error) {
      console.error('权限请求初始化失败:', error);
      reject(error);
    }
  });
};

export const setPermission = (permission: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      // 构造请求数据
      const requestData = {
        action: 'action.permission.settings.request',
        params: { permission },
      };

      // 使用DSBridge调用Native方法
      dsBridge.call(
        'Js2JavaApi.actionFromWebAsync', // 方法名
        requestData, // 参数
        (response: any) => {
          console.log('权限请求原始响应:', response);
          resolve(response);
        },
      );

      // 设置超时
      setTimeout(() => {
        reject(new Error('权限请求超时'));
      }, 10000);
    } catch (error) {
      console.error('权限请求初始化失败:', error);
      reject(error);
    }
  });
};

/**
 * 通用的DSsBridge请求方法
 */
export const requestCommonAction = async (action, params: object): Promise<IMapNavigateResponse> => {
  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      console.log(`action-${action}-dsbridge请求:`, params);

      // 构造请求数据
      const requestData = {
        action,
        params,
      };

      dsBridge.call(
        'Js2JavaApi.actionFromWebAsync', // 方法名
        requestData, // 参数
        (response: any) => {
          console.log(`action-${action}-请求原始响应:`, response);

          try {
            // 解析响应数据
            let responseData;
            if (typeof response === 'string') {
              responseData = JSON.parse(response)?.responseData || JSON.parse(response);
            } else {
              responseData = response?.responseData || response;
            }

            console.log(`action-${action}-请求解析后响应:`, responseData);

            resolve(responseData);
          } catch (error) {
            console.error(`action-${action}请求响应解析失败:`, error);
            reject(new Error(`action-${action}请求响应解析失败`));
          }
        },
      );

      // 设置超时
      setTimeout(() => {
        reject(new Error(`${action}请求超时`));
      }, 10000);
    } catch (error) {
      console.error(`${action}请求初始化失败:`, error);
      reject(error);
    }
  });
};

/**
 * 支付唤起方法
 */
export const requestPay = (params: IPayRequestParams): Promise<IPayResponse> => {
  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      // 构造请求数据
      const requestData = {
        action: 'action.pay.request',
        params,
      };

      dsBridge.call(
        'Js2JavaApi.actionFromWebAsync', // 方法名
        requestData, // 参数
        (response: any) => {
          console.log('支付请求原始响应:', response);

          try {
            // 解析响应数据
            let responseData;
            if (typeof response === 'string') {
              responseData = JSON.parse(response)?.responseData || JSON.parse(response);
            } else {
              responseData = response?.responseData || response;
            }

            console.log('支付请求解析后响应:', responseData);

            // 根据Native协议，检查action和params
            if (responseData?.action === 'action.pay.response' && responseData?.params) {
              resolve(responseData.params);
            } else {
              reject(new Error(`支付请求失败: ${JSON.stringify(responseData)}`));
            }
          } catch (error) {
            console.error('支付请求响应解析失败:', error);
            reject(new Error('支付请求响应解析失败'));
          }
        },
      );

      // 设置超时
      setTimeout(() => {
        reject(new Error('支付请求超时'));
      }, 30000);
    } catch (error) {
      console.error('支付请求初始化失败:', error);
      reject(error);
    }
  });
};

/**
 * 高德地图唤起方法
 */
export const requestMapNavigate = async (params: IMapNavigateRequestParams): Promise<IMapNavigateResponse> => {
  const { longitude, latitude } = await requestLocation();
  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      // 构造请求数据
      const requestData = {
        action: 'action.map.navigate.request',
        params: {
          ...params,
          longitude,
          latitude,
        },
      };

      dsBridge.call(
        'Js2JavaApi.actionFromWebAsync', // 方法名
        requestData, // 参数
        (response: any) => {
          console.log('唤起高德地图原始响应:', response);

          try {
            // 解析响应数据
            let responseData;
            if (typeof response === 'string') {
              responseData = JSON.parse(response)?.responseData || JSON.parse(response);
            } else {
              responseData = response?.responseData || response;
            }

            console.log('唤起高德地图解析后响应:', responseData);

            if (responseData?.action === 'action.map.navigate.response' && responseData?.params) {
              resolve(responseData.params);
            } else {
              reject(new Error(`地图请求失败: ${JSON.stringify(responseData)}`));
            }
          } catch (error) {
            console.error('地图请求响应解析失败:', error);
            reject(new Error('地图请求响应解析失败'));
          }
        },
      );

      // 设置超时
      setTimeout(() => {
        reject(new Error('地图请求超时'));
      }, 10000);
    } catch (error) {
      console.error('地图请求初始化失败:', error);
      reject(error);
    }
  });
};

/**
 * 播放音乐列表
 * @param params 音乐列表参数
 * @returns Promise<IMusicListResponse>
 */
export const requestMusicListPlay = (params: IMusicListRequestParams): Promise<IMusicListResponse> => {
  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      // 构造请求数据
      const requestData = {
        action: 'action.music.list.play',
        params,
      };

      dsBridge.call(
        'Js2JavaApi.actionFromWebAsync', // 方法名
        requestData, // 参数
        (response: any) => {
          console.log('播放音乐列表原始响应:', response);

          try {
            // 解析响应数据
            let responseData;
            if (typeof response === 'string') {
              responseData = JSON.parse(response)?.responseData || JSON.parse(response);
            } else {
              responseData = response?.responseData || response;
            }

            console.log('播放音乐列表解析后响应:', responseData);

            // 根据Native协议，检查action和params
            if (responseData?.action === 'action.music.list.play.response' && responseData?.params) {
              resolve(responseData.params);
            } else {
              reject(new Error(`播放音乐列表失败: ${JSON.stringify(responseData)}`));
            }
          } catch (error) {
            console.error('播放音乐列表响应解析失败:', error);
            reject(new Error('播放音乐列表响应解析失败'));
          }
        },
      );

      // 设置超时
      setTimeout(() => {
        reject(new Error('播放音乐列表请求超时'));
      }, 10000);
    } catch (error) {
      console.error('播放音乐列表初始化失败:', error);
      reject(error);
    }
  });
};

/**
 * 添加到播放列表
 * @param params 音乐列表参数
 * @returns Promise<IMusicListResponse>
 */
export const requestMusicListAdd = (params: IMusicListRequestParams): Promise<IMusicListResponse> => {
  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      // 构造请求数据
      const requestData = {
        action: 'action.music.list.add',
        params,
      };

      dsBridge.call(
        'Js2JavaApi.actionFromWebAsync', // 方法名
        requestData, // 参数
        (response: any) => {
          console.log('添加到播放列表原始响应:', response);

          try {
            // 解析响应数据
            let responseData;
            if (typeof response === 'string') {
              responseData = JSON.parse(response)?.responseData || JSON.parse(response);
            } else {
              responseData = response?.responseData || response;
            }

            console.log('添加到播放列表解析后响应:', responseData);

            // 根据Native协议，检查action和params（兼容两种响应格式）
            const validActions = ['action.music.list.add.response', 'action.music.list.play.response'];
            if (validActions.includes(responseData?.action) && responseData?.params) {
              resolve(responseData.params);
            } else {
              reject(new Error(`添加到播放列表失败: ${JSON.stringify(responseData)}`));
            }
          } catch (error) {
            console.error('添加到播放列表响应解析失败:', error);
            reject(new Error('添加到播放列表响应解析失败'));
          }
        },
      );

      // 设置超时
      setTimeout(() => {
        reject(new Error('添加到播放列表请求超时'));
      }, 10000);
    } catch (error) {
      console.error('添加到播放列表初始化失败:', error);
      reject(error);
    }
  });
};

/**
 * 获取位置信息
 * @returns Promise<LocationResponse>
 */
export const requestLocation = (): Promise<ILocationResponse> => {
  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      // 构造请求数据
      const requestData = {
        action: 'action.location.request',
      };

      console.log('发送位置请求:', requestData);

      // 使用DSBridge调用Native方法
      dsBridge.call(
        'Js2JavaApi.actionFromWebAsync', // 方法名
        requestData, // 参数
        (response: any) => {
          console.log('位置请求原始响应:', response);

          try {
            // 解析响应数据
            let responseData;
            if (typeof response === 'string') {
              responseData = JSON.parse(response);
            } else {
              responseData = response;
            }

            console.log('位置请求解析后响应:', responseData);

            // 根据Native协议，检查action和params
            if (responseData?.action === 'action.location.response' && responseData?.params) {
              const { longitude, latitude } = responseData.params;
              resolve({ longitude, latitude });
            } else {
              reject(new Error(`位置请求失败: ${JSON.stringify(responseData)}`));
            }
          } catch (error) {
            console.error('位置请求响应解析失败:', error);
            reject(new Error('位置请求响应解析失败'));
          }
        },
      );

      // 设置超时
      setTimeout(() => {
        reject(new Error('位置请求超时'));
      }, 10000);
    } catch (error) {
      console.error('位置请求初始化失败:', error);
      reject(error);
    }
  });
};

/**
 * 通用API处理器 - 处理Native调用前端的统一接口
 * @param requestData API请求数据
 * @param callback 回调函数（异步方法使用）
 * @returns 处理结果（同步方法使用）
 */
const handleApiRequest = (request: string, callback?: (result: any) => void): any => {
  const requestData = JSON.parse(request) as IApiRequestParams;
  console.log('收到API请求:', request, '转换后：', requestData);

  try {
    const { action, params } = requestData;

    // 根据action分发处理
    switch (action) {
      case 'action.user.getByName':
        // 根据用户名获取用户信息
        if (callback) {
          setTimeout(() => {
            const { userName } = params || {};
            callback({
              action: 'action.user.getByName.response',
              params: {
                userName,
                userInfo: `JS response userName: ${userName}`,
                timestamp: Date.now(),
              },
              success: true,
            });
          }, 1000);
        }
        break;

      case 'action.test.async.general':
        // 通用异步测试
        if (callback) {
          setTimeout(() => {
            callback({
              action: 'action.test.async.general.response',
              params: {
                message: 'JS response actionToWebAsync',
                timestamp: Date.now(),
              },
              success: true,
            });
          }, 1000);
        }
        break;

      default:
        const errorResponse = {
          action: `${action}.response`,
          success: false,
          message: `未知的action: ${action}`,
        };

        if (callback) {
          callback(errorResponse);
        } else {
          return errorResponse;
        }
        break;
    }
  } catch (error) {
    console.error('API请求处理失败:', error);
    const errorResponse = {
      action: `${requestData.action}.response`,
      success: false,
      message: `处理失败: ${error.message}`,
    };

    if (callback) {
      callback(errorResponse);
    } else {
      return errorResponse;
    }
  }
};

/**
 * 注册通用Java2JsApi命名空间
 * 提供统一的Native调用前端接口
 */
export const registerUniversalJava2JsApi = (): void => {
  try {
    const dsBridge = getDSBridge();

    // 检查是否已注册，避免重复注册
    if (hasJavaScriptMethod('Java2JsApi.actionToWebAsync')) {
      console.log('Java2JsApi已注册，跳过重复注册');
      return;
    }

    // 注册同步和异步方法到Java2JsApi命名空间
    const java2JsApi = {
      // 同步方法 - 处理同步API请求
      actionToWebSync: (requestData: string) => {
        console.log('同步API请求:', requestData);
        return handleApiRequest(requestData);
      },

      // 异步方法 - 处理异步API请求
      actionToWebAsync: (requestData: string, callback: (result: any) => void) => {
        console.log('异步API请求:', requestData);
        handleApiRequest(requestData, callback);
      },
    };

    // 注册同步命名空间
    dsBridge.register('Java2JsApi', {
      actionToWebSync: java2JsApi.actionToWebSync,
    });

    // 注册异步命名空间
    dsBridge.registerAsyn('Java2JsApi', {
      actionToWebAsync: java2JsApi.actionToWebAsync,
    });

    console.log('Java2JsApi通用命名空间注册成功');
  } catch (error) {
    console.error('Java2JsApi注册失败:', error);
  }
};

/**
 * 检查Native方法是否存在
 * @param methodName 方法名
 * @param type 方法类型
 * @returns boolean
 */
export const hasNativeMethod = (methodName: string, type?: 'all' | 'syn' | 'asyn'): boolean => {
  try {
    const dsBridge = getDSBridge();
    return dsBridge.hasNativeMethod(methodName, type);
  } catch (error) {
    console.error('检查Native方法失败:', error);
    return false;
  }
};

/**
 * 注册同步JavaScript API供Native调用
 * @param methodName 方法名或命名空间
 * @param handler 处理函数或API对象
 */
export const registerSyncMethod = (methodName: string, handler: Function | Record<string, Function>): void => {
  try {
    const dsBridge = getDSBridge();
    dsBridge.register(methodName, handler);
    console.log(`同步方法注册成功: ${methodName}`);
  } catch (error) {
    console.error(`同步方法注册失败: ${methodName}`, error);
  }
};

/**
 * 注册异步JavaScript API供Native调用
 * @param methodName 方法名或命名空间
 * @param handler 处理函数或API对象
 */
export const registerAsyncMethod = (methodName: string, handler: Function | Record<string, Function>): void => {
  try {
    const dsBridge = getDSBridge();
    dsBridge.registerAsyn(methodName, handler);
    console.log(`异步方法注册成功: ${methodName}`);
  } catch (error) {
    console.error(`异步方法注册失败: ${methodName}`, error);
  }
};

/**
 * 批量注册同步JavaScript API
 * @param namespace 命名空间
 * @param apiObject API对象，包含多个方法
 */
export const registerSyncNamespace = (namespace: string, apiObject: Record<string, Function>): void => {
  try {
    const dsBridge = getDSBridge();
    dsBridge.register(namespace, apiObject);
    console.log(`同步命名空间注册成功: ${namespace}`, Object.keys(apiObject));
  } catch (error) {
    console.error(`同步命名空间注册失败: ${namespace}`, error);
  }
};

/**
 * 批量注册异步JavaScript API
 * @param namespace 命名空间
 * @param apiObject API对象，包含多个方法
 */
export const registerAsyncNamespace = (namespace: string, apiObject: Record<string, Function>): void => {
  try {
    const dsBridge = getDSBridge();
    dsBridge.registerAsyn(namespace, apiObject);
    console.log(`异步命名空间注册成功: ${namespace}`, Object.keys(apiObject));
  } catch (error) {
    console.error(`异步命名空间注册失败: ${namespace}`, error);
  }
};

/**
 * 检查JavaScript方法是否存在
 * @param handlerName 方法名，可包含命名空间
 * @param type 方法类型：'all' | 'syn' | 'asyn'
 * @returns boolean
 */
export const hasJavaScriptMethod = (handlerName: string, type: 'all' | 'syn' | 'asyn' = 'all'): boolean => {
  try {
    const dsBridge = getDSBridge();
    return dsBridge.hasNativeMethod(handlerName, type);
  } catch (error) {
    console.error('检查JavaScript方法失败:', error);
    return false;
  }
};

/**
 * 禁用/启用JavaScript对话框阻塞
 * @param disable true为禁用阻塞，false为启用阻塞
 */
export const disableJavaScriptDialogBlock = (disable: boolean = true): void => {
  try {
    const dsBridge = getDSBridge();
    dsBridge.disableJavascriptDialogBlock(disable);
    console.log(`JavaScript对话框阻塞${disable ? '已禁用' : '已启用'}`);
  } catch (error) {
    console.error('设置JavaScript对话框阻塞失败:', error);
  }
};

// 导出常用的API注册示例类型定义
export interface SyncApiHandler {
  (...args: any[]): any;
}

export interface AsyncApiHandler {
  (...args: any[]): void;
  // 异步方法的最后一个参数应该是回调函数
}

export interface ApiNamespace {
  [methodName: string]: SyncApiHandler | AsyncApiHandler;
}

// 权限常量（供useDSBridge使用）
export const PERMISSIONS = {
  MIC: 'permission.record.audio',
  CAMERA: 'permission.camera',
  NOTIFICATIONS: 'permission.notifications',
  MEDIA_IMAGE: 'permission.media.images',
  LOCATION: 'permission.location',
};

export const PERMISSIONS_NAME_MAP = {
  'permission.record.audio': '麦克风',
  'permission.camera': '相机',
  'permission.notifications': '通知',
  'permission.media.images': '相册',
  'permission.location': '定位',
};

/**
 * 录音请求参数接口
 */
export interface IAudioRecordRequestParams {
  [key: string]: any;
}

/**
 * 录音响应接口
 */
export interface IAudioRecordResponse {
  code?: number;
  message?: string;
  success?: boolean;
  [key: string]: any;
}

/**
 * 开启录音
 * @param params 录音请求参数（可选）
 * @returns Promise<IAudioRecordResponse>
 */
export const startAudioRecord = (params?: IAudioRecordRequestParams): Promise<any> => {
  const { setRecordStatus } = useAudioRecordStore.getState();
  setRecordStatus({
    status: EAudioRecordStatus.SAVEING,
    isLoading: true,
  });
  console.log('请求开启麦克风');

  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      // 构造请求数据
      const requestData = {
        action: 'action.audio.record.start',
        params: {
          recordInterval: 320,
        },
      };
      // 记录超时定时器，避免在已 resolve/reject 后仍然触发
      const timeoutId = setTimeout(() => {
        setRecordStatus({
          status: EAudioRecordStatus.ERROR,
          isLoading: false,
          message: '麦克风连接失败！',
        });
        console.error('开启录音请求超时');
        reject({ message: '开启录音请求超时' });
      }, 10000);

      dsBridge.call('Js2JavaApi.actionFromWebAsync', requestData, (response: any) => {
        // 只要 native 有回调，就先清掉超时
        clearTimeout(timeoutId);
        try {
          setRecordStatus({
            status: EAudioRecordStatus.RECORDING,
            isLoading: false,
          });
          console.log('已开启麦克风');
          resolve(response);
        } catch (error) {
          console.error('开启录音响应解析失败:', error);
          setRecordStatus({
            status: EAudioRecordStatus.ERROR,
            isLoading: false,
            message: '麦克风连接失败！',
          });
          console.error('开启录音响应解析失败');
          reject({ message: '开启录音响应解析失败' });
        }
      });
    } catch (error) {
      console.error('开启录音初始化失败:', error);
      setRecordStatus({
        status: EAudioRecordStatus.ERROR,
        isLoading: false,
        message: '麦克风连接失败！',
      });
      reject(error);
    }
  });
};

/**
 * 结束录音
 * @param params 录音请求参数（可选）
 * @returns Promise<IAudioRecordResponse>
 */
export const stopAudioRecord = (params?: IAudioRecordRequestParams): Promise<any> => {
  const { setRecordStatus } = useAudioRecordStore.getState();
  setRecordStatus({
    status: EAudioRecordStatus.SAVEING,
    isLoading: true,
  });
  console.log('请求断开麦克风');

  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      // 构造请求数据
      const requestData = {
        action: 'action.audio.record.stop',
        params: params || {},
      };
      // 记录超时定时器
      const timeoutId = setTimeout(() => {
        setRecordStatus({
          status: EAudioRecordStatus.ERROR,
          isLoading: false,
          message: '麦克风断开异常！',
        });
        console.error('结束录音请求超时');
        reject({ message: '结束录音请求超时' });
      }, 10000);

      dsBridge.call('Js2JavaApi.actionFromWebAsync', requestData, (response: any) => {
        clearTimeout(timeoutId);
        try {
          setRecordStatus({
            status: EAudioRecordStatus.STOPPED,
            isLoading: false,
          });
          console.log('已断开麦克风');
          resolve(response);
        } catch (error) {
          setRecordStatus({
            status: EAudioRecordStatus.ERROR,
            isLoading: false,
            message: '麦克风断开异常！',
          });
          console.error('结束录音响应解析失败:', error);
          reject({ message: '结束录音响应解析失败' });
        }
      });
    } catch (error) {
      setRecordStatus({
        status: EAudioRecordStatus.ERROR,
        isLoading: false,
        message: '麦克风断开异常！',
      });
      console.error('结束录音初始化失败:', error);
      reject(error);
    }
  });
};

/**
 * 暂停录音
 * @param params 录音请求参数（可选）
 * @returns Promise<IAudioRecordResponse>
 */
export const pauseAudioRecord = (params?: IAudioRecordRequestParams): Promise<any> => {
  const { setRecordStatus } = useAudioRecordStore.getState();
  setRecordStatus({
    status: EAudioRecordStatus.PAUSED,
    isLoading: true,
  });
  console.log('请求暂停麦克风');

  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      // 构造请求数据
      const requestData = {
        action: 'action.audio.record.pause',
        params: params || {},
      };
      // 记录超时定时器
      const timeoutId = setTimeout(() => {
        setRecordStatus({
          status: EAudioRecordStatus.RECORDING,
          isLoading: false,
        });
        console.error('暂停录音请求超时');
        reject({ message: '暂停录音请求超时' });
      }, 10000);

      dsBridge.call('Js2JavaApi.actionFromWebAsync', requestData, (response: any) => {
        clearTimeout(timeoutId);
        try {
          setRecordStatus({
            status: EAudioRecordStatus.PAUSED,
            isLoading: false,
          });
          console.log('已暂停麦克风');
          resolve(response);
        } catch (error) {
          setRecordStatus({
            status: EAudioRecordStatus.RECORDING,
            isLoading: false,
          });
          console.error('暂停录音响应解析失败:', error);
          reject({ message: '暂停录音响应解析失败' });
        }
      });
    } catch (error) {
      setRecordStatus({
        status: EAudioRecordStatus.RECORDING,
        isLoading: false,
      });
      console.error('暂停录音初始化失败:', error);
      reject(error);
    }
  });
};

/**
 * 设备ID响应接口
 */
export interface IDeviceIdResponse {
  deviceId: string;
}

/**
 * 获取设备ID
 * @returns Promise<IDeviceIdResponse>
 */
export const getDeviceId = (): Promise<IDeviceIdResponse> => {
  return new Promise((resolve, reject) => {
    try {
      const dsBridge = getDSBridge();

      const requestData = {
        action: 'action.device.id.request',
      };

      dsBridge.call('Js2JavaApi.actionFromWebAsync', requestData, (response: any) => {
        try {
          let responseData;
          if (typeof response === 'string') {
            responseData = JSON.parse(response)?.responseData || JSON.parse(response);
          } else {
            responseData = response?.responseData || response;
          }

          if (responseData?.action === 'action.device.id.response' && responseData?.params) {
            const { deviceId } = responseData.params;
            resolve({ deviceId });
          } else {
            reject({ deviceId: '' });
          }
        } catch (error) {
          console.error('获取设备ID响应解析失败:', error);
          reject({ deviceId: '' });
        }
      });

      setTimeout(() => {
        reject({ deviceId: '' });
      }, 10000);
    } catch (error) {
      console.error('获取设备ID初始化失败:', error);
      reject({ deviceId: '' });
    }
  });
};
