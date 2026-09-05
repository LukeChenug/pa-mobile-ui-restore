import { useState } from 'react';
import {
  requestPermission,
  requestLocation,
  PERMISSIONS,
  IPermissionRequestParams,
  hasNativeMethod,
  registerSyncMethod,
  registerAsyncMethod,
  registerSyncNamespace,
  registerAsyncNamespace,
  hasJavaScriptMethod,
  disableJavaScriptDialogBlock,
  registerUniversalJava2JsApi,
  SyncApiHandler,
  AsyncApiHandler,
  ApiNamespace,
  setPermission,
  requestPay,
  IPayRequestParams,
  requestMapNavigate,
  IDeviceBindRequestParams,
  IMapNavigateRequestParams,
  requestCommonAction,
  requestMusicListPlay,
  requestMusicListAdd,
  IMusicListRequestParams,
} from '@/utils/dsbridge';

export const useDSBridge = () => {
  const [loading, setLoading] = useState(false);

  // 通用权限请求方法（底层方法）
  const requestPermissionGeneric = async (params: IPermissionRequestParams) => {
    setLoading(true);
    console.log(params, 'params');
    try {
      return await requestPermission(params);
    } finally {
      setLoading(false);
    }
  };
  // 通用设置权限请求方法（底层方法）
  const setPermissionGeneric = async (params: string) => {
    setLoading(true);
    console.log(params, 'params');
    try {
      return await setPermission(params);
    } finally {
      setLoading(false);
    }
  };

  // 便捷方法 - 麦克风权限
  const requestMicPermission = async (toSettings = false) => {
    return requestPermissionGeneric({
      permission: PERMISSIONS.MIC,
      toSettings,
    });
  };

  // 便捷方法 - 相册权限
  const requestImagesPermission = async (toSettings = false) => {
    return requestPermissionGeneric({
      permission: PERMISSIONS.MEDIA_IMAGE,
      toSettings,
    });
  };

  // 便捷方法 - 相机权限
  const requestCameraPermission = async (toSettings = false) => {
    return requestPermissionGeneric({
      permission: PERMISSIONS.CAMERA,
      toSettings,
    });
  };

  // 便捷方法 - 通知权限
  const requestNotificationPermission = async (toSettings = false) => {
    return requestPermissionGeneric({
      permission: PERMISSIONS.NOTIFICATIONS,
      toSettings,
    });
  };

  // 便捷方法 - 位置权限
  const requestLocationPermission = async (toSettings = false) => {
    return requestPermissionGeneric({
      permission: PERMISSIONS.LOCATION,
      toSettings,
    });
  };

  // 便捷方法 - 剪切板权限
  const requestClipboardPermission = async (toSettings = false) => {
    return requestPermissionGeneric({
      permission: 'Manifest.permission.READ_CLIPBOARD', // 根据实际情况调整
      toSettings,
    });
  };

  // 位置获取
  const getLocation = async () => {
    setLoading(true);
    try {
      const location = await requestLocation();
      return location;
    } finally {
      setLoading(false);
    }
  };

  // 便捷方法 - 支付
  const requestPayGeneric = async (params: IPayRequestParams) => {
    setLoading(true);
    console.log(params, 'params-requestPayGeneric');
    try {
      return await requestPay(params);
    } finally {
      setLoading(false);
    }
  };

  // 便捷方法 - 设备绑定
  const requestDeviceBindGeneric = async (params: IDeviceBindRequestParams) => {
    setLoading(true);
    console.log(params, 'params-requestDeviceBindGeneric');
    try {
      return await requestCommonAction('action.device.bind.request', params);
    } finally {
      setLoading(false);
    }
  };

  // 便捷方法 - 设备解绑
  const requestDeviceUnbindGeneric = async (params: IDeviceBindRequestParams) => {
    setLoading(true);
    console.log(params, 'params-requestDeviceBindGeneric');
    try {
      return await requestCommonAction('action.device.unbind.request', params);
    } finally {
      setLoading(false);
    }
  };

  // 便捷方法 - 地图导航
  const requestMapNavigateGeneric = async (params: IMapNavigateRequestParams) => {
    setLoading(true);
    console.log(params, 'params-requestMapNavigateGeneric');
    try {
      return await requestMapNavigate(params);
    } finally {
      setLoading(false);
    }
  };

  // 便捷方法 - 音乐播放列表控制（替换当前列表）
  const requestMusicListPlay = async (params: { type?: 'music' | 'podcast'; list: any[] }) => {
    setLoading(true);
    console.log(params, 'params-requestMusicListPlay');
    try {
      // 默认 type 为 music
      const requestParams = {
        type: params.type || 'music',
        list: params.list,
      };
      return await requestCommonAction('action.music.list.play', requestParams);
    } finally {
      setLoading(false);
    }
  };

  // 便捷方法 - 添加到播放列表
  const requestMusicListAdd = async (params: { type?: 'music' | 'podcast'; list: any[] }) => {
    setLoading(true);
    console.log(params, 'params-requestMusicListAdd');
    try {
      // 默认 type 为 music
      const requestParams = {
        type: params.type || 'music',
        list: params.list,
      };
      return await requestCommonAction('action.music.list.add', requestParams);
    } finally {
      setLoading(false);
    }
  };

  // 便捷方法 - 音乐控制（播放/暂停/上一首/下一首）
  const requestMusicControl = async (params: {
    type?: 'music' | 'podcast';
    act: 'play' | 'pause' | 'pre' | 'next';
  }) => {
    setLoading(true);
    console.log(params, 'params-requestMusicControl');
    try {
      // 默认 type 为 music
      const requestParams = {
        type: params.type || 'music',
        act: params.act,
      };
      return await requestCommonAction('action.music.control', requestParams);
    } finally {
      setLoading(false);
    }
  };

  // 便捷方法 - 音乐浮窗显示/隐藏
  const requestMusicDisplay = async (params: { act: 'show' | 'hide'; keepPlaylist?: boolean }) => {
    setLoading(true);
    console.log(params, 'params-requestMusicDisplay');
    try {
      return await requestCommonAction('action.music.display', params);
    } finally {
      setLoading(false);
    }
  };

  // 检查Native方法是否存在
  const checkNativeMethod = (methodName: string, type?: 'all' | 'syn' | 'asyn') => {
    return hasNativeMethod(methodName, type);
  };

  const registerSync = (methodName: string, handler: SyncApiHandler) => {
    return registerSyncMethod(methodName, handler);
  };

  // 注册异步方法
  const registerAsync = (methodName: string, handler: AsyncApiHandler) => {
    return registerAsyncMethod(methodName, handler);
  };

  // 注册同步命名空间
  const registerSyncAPI = (namespace: string, apiObject: ApiNamespace) => {
    return registerSyncNamespace(namespace, apiObject);
  };

  // 注册异步命名空间
  const registerAsyncAPI = (namespace: string, apiObject: ApiNamespace) => {
    return registerAsyncNamespace(namespace, apiObject);
  };

  // 检查JS方法是否存在
  const checkJSMethod = (handlerName: string, type?: 'all' | 'syn' | 'asyn') => {
    return hasJavaScriptMethod(handlerName, type);
  };

  // 设置对话框阻塞
  const setDialogBlock = (disable: boolean) => {
    return disableJavaScriptDialogBlock(disable);
  };

  const initUniversalApi = () => {
    return registerUniversalJava2JsApi();
  };

  return {
    loading,

    // 便捷方法
    requestMicPermission,
    requestCameraPermission,
    requestImagesPermission,
    requestLocationPermission,
    requestClipboardPermission,
    requestNotificationPermission,
    getLocation,

    // 支付
    requestPay: requestPayGeneric,

    // 绑定设备
    requestDeviceBind: requestDeviceBindGeneric,

    // 设备解绑
    requestDeviceUnbind: requestDeviceUnbindGeneric,

    // 地图导航
    requestMapNavigate: requestMapNavigateGeneric,

    // 音乐控制
    requestMusicListPlay,
    requestMusicListAdd,
    requestMusicControl,
    requestMusicDisplay,

    // 通用方法
    requestPermission: requestPermissionGeneric,
    setPermission: setPermissionGeneric,
    checkNativeMethod,

    // JS注册Native方法
    initUniversalApi,
    registerSync,
    registerAsync,
    registerSyncAPI,
    registerAsyncAPI,
    checkJSMethod,
    setDialogBlock,
  };
};
