// 游戏和手势测试页共用同一套模型和识别参数。点击摄像头按钮时才加载运行库。
async function createHandTracker() {
  // The runtime, wasm and Hand Landmarker model are all bundled locally, so the
  // camera gesture mode works offline when the page is served from localhost/HTTPS.
  const runtime = new URL('vendor/tasks-vision/', location.href).href;
  const localModel = new URL('vendor/hand-landmarker/hand_landmarker.task', location.href).href;
  const remoteModel = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
  const { FilesetResolver, HandLandmarker } = await import(runtime + 'vision_bundle.mjs');
  const files = await FilesetResolver.forVisionTasks(runtime + 'wasm');

  let modelAssetPath = remoteModel;
  if (location.protocol !== 'file:') {
    try {
      const response = await fetch(localModel, { method: 'HEAD' });
      if (response.ok) modelAssetPath = localModel;
    } catch {
      // 静态服务器无法提供本地模型时，使用同一版本的官方模型。
    }
  }

  async function create(delegate) {
    const landmarker = await HandLandmarker.createFromOptions(files, {
      baseOptions: { modelAssetPath, delegate },
      runningMode: 'VIDEO',
      numHands: 2,
      minHandDetectionConfidence: 0.5,
      minHandPresenceConfidence: 0.5,
      minTrackingConfidence: 0.5
    });
    return { landmarker, delegate, modelSrc: modelAssetPath === localModel ? '本地文件' : '谷歌服务器' };
  }

  try {
    return await create('GPU');
  } catch {
    return create('CPU');
  }
}
