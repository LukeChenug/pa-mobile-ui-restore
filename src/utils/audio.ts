export function convertToWav(audioBuffer) {
  const numOfChan = audioBuffer.numberOfChannels,
    length = audioBuffer.length * 2 * numOfChan, // 每个样本占2字节
    buffer = new ArrayBuffer(44 + length), // WAV头+音频数据
    view = new DataView(buffer);

  // 写入WAV头部信息
  function writeString(view, offset, str) {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  }

  // RIFF chunk descriptor/identifier
  writeString(view, 0, 'RIFF');
  // RIFF chunk length
  view.setUint32(4, 36 + length, true); // 总长度减去前8个字节的'RIFF'标识和长度本身
  // RIFF type
  writeString(view, 8, 'WAVE');
  // format chunk identifier
  writeString(view, 12, 'fmt ');
  // format chunk length
  view.setUint32(16, 16, true); // PCM=16
  // sample format (raw)
  view.setUint16(20, 1, true); // PCM=1
  // stereo or mono
  view.setUint16(22, numOfChan, true);
  // sample rate
  view.setUint32(24, audioBuffer.sampleRate, true);
  // byte rate (sample rate * block align)
  view.setUint32(28, audioBuffer.sampleRate * 2 * numOfChan, true);
  // block align (channel count * bytes per sample)
  view.setUint16(32, numOfChan * 2, true);
  // bits per sample
  view.setUint16(34, 16, true);
  // data chunk identifier
  writeString(view, 36, 'data');
  // data chunk length
  view.setUint32(40, length, true);

  // 写入PCM样本
  let index = 44;
  for (let i = 0; i < audioBuffer.length; i++) {
    for (let channel = 0; channel < numOfChan; channel++) {
      const volume = Math.max(-1, Math.min(1, audioBuffer.getChannelData(channel)[i]));
      view.setInt16(index, volume < 0 ? volume * 0x8000 : volume * 0x7fff, true);
      index += 2;
    }
  }

  // 返回Blob对象
  return new Blob([view], { type: 'audio/wav' });
}

// 合并音频片段
export const mergeAudioChunks = (chunks: Float32Array[]) => {
  const totalLength = chunks.reduce((acc, chunk) => acc + chunk.length, 0);
  const result = new Float32Array(totalLength);
  let offset = 0;
  chunks.forEach((chunk) => {
    result.set(chunk, offset);
    offset += chunk.length;
  });
  return result;
};
// WAV 编码
export const encodeWAV = (samples: Float32Array, sampleRate: number) => {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  // WAV 头部写入
  const writeString = (view: DataView, offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, 'data');
  view.setUint32(40, samples.length * 2, true);

  // PCM 数据转换
  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Blob([view], { type: 'audio/wav' });
};

export function writeUTFBytes(view, offset, string) {
  for (let i = 0; i < string.length; i++) {
    view.setUint8(offset + i, string.charCodeAt(i));
  }
}
export function playWav(blob) {
  const audioUrl = URL.createObjectURL(blob);
  const audio = new Audio(audioUrl);
  console.log('--audio---', audio);
  audio.play();
}

export function formatRecordTime(ms: number): string {
  // 计算总分钟数
  const minutes = Math.floor(ms / 60000);
  // 计算剩余的毫秒数，并转换为秒数
  const seconds = Math.floor((ms % 60000) / 1000);
  // 保留的毫秒数（我们取百位数）
  const millisecs = Math.floor((ms % 1000) / 10);

  // 使用padStart确保秒和分钟始终是两位数
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${millisecs.toString().padStart(2, '0')}`;
}

// 将二进制数据转换为 Float32Array
// export const pcmToFloat32 = (pcmData: Uint8Array): Float32Array => {
//   // 确保数据长度是偶数
//   const alignedLength = Math.floor(pcmData.length / 2) * 2;
//   const alignedData = pcmData.slice(0, alignedLength);

//   // 创建 Int16Array 视图
//   const int16Data = new Int16Array(alignedData.buffer, alignedData.byteOffset, alignedLength / 2);
//   const float32Data = new Float32Array(int16Data.length);

//   // 转换为 Float32
//   for (let i = 0; i < int16Data.length; i++) {
//     float32Data[i] = int16Data[i] / 0x8000;
//   }

//   return float32Data;
// };

// export const pcmToFloat32 = (pcmData: Uint8Array): Float32Array => {
//   const int16Data = new Int16Array(pcmData.buffer);
//   const float32Data = new Float32Array(int16Data.length);
//   for (let i = 0; i < int16Data.length; i++) {
//     float32Data[i] = int16Data[i] / 0x8000;
//   }
//   return float32Data;
// };

export const pcmToFloat32 = (pcmData: Uint8Array): Float32Array => {
  const dataView = new DataView(pcmData.buffer, pcmData.byteOffset, pcmData.length);
  const float32Data = new Float32Array(Math.floor(pcmData.length / 2));

  for (let i = 0; i < float32Data.length; i++) {
    const int16Value = dataView.getInt16(i * 2, true); // true for little-endian
    float32Data[i] = int16Value / 0x8000;
  }

  return float32Data;
};

// 平滑处理的 PCM 转换函数
export const pcmToFloat32Smooth = (pcmData: Uint8Array): Float32Array => {
  // 确保数据长度是偶数
  const alignedLength = Math.floor(pcmData.length / 2) * 2;
  const alignedData = pcmData.slice(0, alignedLength);

  // 创建 Int16Array 视图
  const int16Data = new Int16Array(alignedData.buffer, alignedData.byteOffset, alignedLength / 2);

  const float32Data = new Float32Array(int16Data.length);

  // 使用简单的移动平均进行平滑处理
  const windowSize = 3;
  const halfWindow = Math.floor(windowSize / 2);

  for (let i = 0; i < int16Data.length; i++) {
    let sum = 0;
    let count = 0;

    for (let j = Math.max(0, i - halfWindow); j <= Math.min(int16Data.length - 1, i + halfWindow); j++) {
      sum += int16Data[j];
      count++;
    }

    float32Data[i] = sum / count / 0x8000;
  }

  return float32Data;
};

export const writeString = (view: DataView, offset: number, string: string) => {
  for (let i = 0; i < string.length; i++) {
    view.setUint8(offset + i, string.charCodeAt(i));
  }
};

// WAV 文件创建函数
export const createWavFromAudioBuffer = (audioBuffer: AudioBuffer): Blob => {
  const numChannels = 1; // mono
  const { sampleRate } = audioBuffer;
  const bitDepth = 16;
  const bytesPerSample = bitDepth / 8;
  const blockAlign = numChannels * bytesPerSample;

  const samples = audioBuffer.length;
  const dataSize = samples * blockAlign;
  const headerSize = 44;
  const totalSize = headerSize + dataSize;

  const arrayBuffer = new ArrayBuffer(totalSize);
  const dataView = new DataView(arrayBuffer);

  // WAV Header
  writeString(dataView, 0, 'RIFF');
  dataView.setUint32(4, totalSize - 8, true);
  writeString(dataView, 8, 'WAVE');
  writeString(dataView, 12, 'fmt ');
  dataView.setUint32(16, 16, true);
  dataView.setUint16(20, 1, true); // PCM format
  dataView.setUint16(22, numChannels, true);
  dataView.setUint32(24, sampleRate, true);
  dataView.setUint32(28, sampleRate * blockAlign, true);
  dataView.setUint16(32, blockAlign, true);
  dataView.setUint16(34, bitDepth, true);
  writeString(dataView, 36, 'data');
  dataView.setUint32(40, dataSize, true);

  // 写入音频数据
  const channelData = audioBuffer.getChannelData(0);
  let offset = 44;

  for (let i = 0; i < samples; i++) {
    const sample = Math.max(-1, Math.min(1, channelData[i]));
    const int16 = Math.round(sample < 0 ? sample * 0x8000 : sample * 0x7fff);
    dataView.setInt16(offset, int16, true);
    offset += 2;
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
};
