import { getOssUploadUri, uploadOssFile } from '@/utils/api/oss';
import { getLocalUserToken } from '@/config';

export function uploadFileToOss(options) {
  const { file, onProgress, onSuccess, onError, imageStyle } = options;

  return new Promise(async (resolve, reject) => {
    // 判断是否为图片类型
    const isImage = file.type.startsWith('image/');
    // 如果传入了自定义 imageStyle 则使用，否则使用默认值
    const style = isImage ? imageStyle || 'image/resize,w_200,h_200' : '';

    const opts: any = {
      contentType: file.type,
      path: `omniasst/omim/chat/${getLocalUserToken()?.userId}/${+new Date()}_${file.name}`,
    };
    const params = {};
    if (isImage) {
      params.style = style;
    }

    const res = await getOssUploadUri({
      opts,
      params,
    });
    if (!res?.data?.resContent?.putUrl) {
      console.log('error');
      resolve(res);
      onError(res);
      return;
    }
    const param = new FormData();
    param.append('file', file);

    const res2 = await uploadOssFile({
      url: res?.data?.resContent?.putUrl?.replace('http://', 'https://'),
      host: '',
      params: file,
      timeout: 1000 * 60 * 5,
      withCredentials: false,
      headers: {
        'Content-Type': file.type,
      },
      onUploadProgress: (progressEvent) => {
        // const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress({ percent: progressEvent.loaded * 100 });
      },
    });

    if ((res2 as any)?.status === 200) {
      // 构造返回数据，保持兼容性
      const result = {
        data: {
          getUrl: res?.data?.resContent?.getUrl,
          resizeUrl: res?.data?.resContent?.resizeUrl, // 图片才有
          pureUrl: res?.data?.resContent?.pureUrl,
        },
      };
      file.url = res?.data?.resContent?.getUrl;
      resolve(result);
      onSuccess(result);
    } else {
      resolve(res);
      onError(res2);
    }
  });
}

export async function uploadHtmlCodeToOss(options: {
  file: string;
  name: string;
  onProgress?: (progress: { percent: number }) => void;
  onSuccess?: (res: any) => void;
  onError?: (err: any) => void;
}) {
  const { file, name, onProgress, onSuccess, onError } = options;
  // console.log('uploadHtmlCodeToOss', file);

  const res = await getOssUploadUri({
    opts: {
      contentType: 'text/html',
      path: `omniasst/omni/template/html/${name}.html`,
      style: '',
    },
  });

  if (!res?.data?.resContent?.putUrl) {
    console.log('error: no putUrl');
    onError?.(res);
    return res;
  }
  const uploadRes = await uploadOssFile({
    host: '',
    url: `${res?.data?.resContent.putUrl.replace('http://', 'https://')}`,
    headers: { 'Content-Type': 'text/html', 'Cache-Control': 'no-cache' },
    timeout: 1000 * 60 * 5,
    withCredentials: false,
    params: file,
    onUploadProgress: (progressEvent: ProgressEvent) => {
      onProgress?.({ percent: (progressEvent.loaded / progressEvent.total!) * 100 });
    },
  });
  console.log('uploadRes', uploadRes);

  if ((uploadRes as any)?.status === 200) {
    const result = { ...res, url: res?.data?.resContent.getUrl };
    onSuccess?.(result);
    return result;
  } else {
    onError?.(uploadRes);
    return uploadRes;
  }
}
