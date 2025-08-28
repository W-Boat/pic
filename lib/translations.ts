/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export const translations = {
  en: {
    // Header
    headerTitle: 'Pixshop',
    aboutButton: 'About',
    photoEditorMode: 'Photo Editor',
    imageGeneratorMode: 'Image Generation',

    // Language Switcher
    langEn: 'EN',
    langZh: '中文',

    // Start Screen
    startScreenTitle: 'AI-Powered Photo Editing, ',
    startScreenTitleSpan: 'Simplified',
    startScreenSubtitle: 'Retouch photos, apply creative filters, or make professional adjustments using simple text prompts. No complex tools needed.',
    uploadImage: 'Upload an Image',
    dragAndDrop: 'or drag and drop a file',
    preciseRetouching: 'Precise Retouching',
    preciseRetouchingDesc: 'Click any point on your image to remove blemishes, change colors, or add elements with pinpoint accuracy.',
    creativeFilters: 'Creative Filters',
    creativeFiltersDesc: 'Transform photos with artistic styles. From vintage looks to futuristic glows, find or create the perfect filter.',
    proAdjustments: 'Pro Adjustments',
    proAdjustmentsDesc: 'Enhance lighting, blur backgrounds, or change the mood. Get studio-quality results without complex tools.',

    // App Component
    // Tabs
    tabRetouch: 'Retouch',
    tabCrop: 'Crop',
    tabAdjust: 'Adjust',
    tabFilters: 'Filters',
    // Main Controls
    loadingMessage: 'AI is working its magic...',
    loadingMessage1: 'Summoning pixels from the ether...',
    loadingMessage2: 'Painting with light and logic...',
    loadingMessage3: 'Composing your masterpiece...',
    loadingMessage4: 'This can take a moment, great art needs patience.',
    retouchPromptHotspot: 'Great! Now describe your localized edit below.',
    retouchPromptClick: 'Click an area on the image to make a precise edit.',
    retouchInputPlaceholderActive: "e.g., 'change my shirt color to blue'",
    retouchInputPlaceholderInactive: 'First click a point on the image',
    generate: 'Generate',
    // Bottom buttons
    undo: 'Undo',
    redo: 'Redo',
    compare: 'Compare',
    reset: 'Reset',
    uploadNew: 'Upload New',
    downloadImage: 'Download Image',
    // Errors
    errorTitle: 'An Error Occurred',
    tryAgain: 'Try Again',
    errorNoImage: 'No image loaded to edit.',
    errorNoPrompt: 'Please enter a description for your edit.',
    errorNoHotspot: 'Please click on the image to select an area to edit.',
    errorCropSelection: 'Please select an area to crop.',
    errorCropProcess: 'Could not process the crop.',
    errorFilterNoImage: 'No image loaded to apply a filter to.',
    errorAdjustNoImage: 'No image loaded to apply an adjustment to.',
    errorNoReference: 'The selected model requires a reference image.',
    // Compare tooltip
    compareTooltip: 'Press and hold to see original image',


    // Adjustment Panel
    adjustmentPanelTitle: 'Apply a Professional Adjustment',
    adjustmentPanelPlaceholder: "Or describe an adjustment (e.g., 'change background to a forest')",
    applyAdjustment: 'Apply Adjustment',
    // Presets
    blurBackground: 'Blur Background',
    enhanceDetails: 'Enhance Details',
    warmerLighting: 'Warmer Lighting',
    studioLight: 'Studio Light',

    // Filter Panel
    filterPanelTitle: 'Apply a Filter',
    filterPanelPlaceholder: "Or describe a custom filter (e.g., '80s synthwave glow')",
    applyFilter: 'Apply Filter',
    // Presets
    synthwave: 'Synthwave',
    anime: 'Anime',
    lomo: 'Lomo',
    glitch: 'Glitch',

    // Crop Panel
    cropPanelTitle: 'Crop Image',
    cropPanelSubtitle: 'Click and drag on the image to select a crop area.',
    aspectRatio: 'Aspect Ratio:',
    aspectFree: 'free',
    applyCrop: 'Apply Crop',

    // Image Generator
    imageGeneratorTitle: 'Text-to-Image Generation',
    imageGeneratorSubtitle: 'Describe any image you can imagine, and let AI bring it to life.',
    imageGeneratorPlaceholder: "e.g., 'A majestic lion wearing a crown, photorealistic, cinematic lighting'",
    generateImageButton: 'Generate Image',
    modelSelectorLabel: 'Model',
    errorGeneratingImage: 'An error occurred while generating the image. Please try again.',
    downloadGeneratedImage: 'Download Image',
    generationModel: 'Generation Model',
    aspectRatioLabel: 'Aspect Ratio',
    imagen4Description: 'Best for photorealism and prompt adherence.',
    geminiFlashDescription: 'Uses a reference image for inspiration. Aspect ratio is fixed.',
    uploadReferenceImage: 'Reference Image',
    clearImage: 'Clear',
  },
  zh: {
    // Header
    headerTitle: 'Pixshop',
    aboutButton: '关于',
    photoEditorMode: '照片编辑器',
    imageGeneratorMode: '文生图',

    // Language Switcher
    langEn: 'EN',
    langZh: '中文',

    // Start Screen
    startScreenTitle: 'AI 驱动的照片编辑，',
    startScreenTitleSpan: '从未如此简单',
    startScreenSubtitle: '使用简单的文本提示修饰照片、应用创意滤镜或进行专业调整。无需复杂工具。',
    uploadImage: '上传图片',
    dragAndDrop: '或拖放文件',
    preciseRetouching: '精确修饰',
    preciseRetouchingDesc: '点击图片上的任意点，精确去除瑕疵、改变颜色或添加元素。',
    creativeFilters: '创意滤镜',
    creativeFiltersDesc: '用艺术风格改变照片。从复古感到未来光效，找到或创建完美的滤镜。',
    proAdjustments: '专业调整',
    proAdjustmentsDesc: '增强光线、模糊背景或改变氛围。无需复杂工具即可获得影棚级效果。',

    // App Component
    // Tabs
    tabRetouch: '修饰',
    tabCrop: '裁剪',
    tabAdjust: '调整',
    tabFilters: '滤镜',
    // Main Controls
    loadingMessage: 'AI 正在施展魔法...',
    loadingMessage1: '正在从以太中召唤像素...',
    loadingMessage2: '正在用光与逻辑绘画...',
    loadingMessage3: '正在创作您的杰作...',
    loadingMessage4: '这可能需要一点时间，伟大的艺术需要耐心。',
    retouchPromptHotspot: '很好！现在请在下方描述您的局部编辑。',
    retouchPromptClick: '请在图片上点击一个区域进行精确编辑。',
    retouchInputPlaceholderActive: "例如，“把我的衬衫颜色改成蓝色”",
    retouchInputPlaceholderInactive: '请先在图片上点击一个点',
    generate: '生成',
    // Bottom buttons
    undo: '撤销',
    redo: '重做',
    compare: '对比',
    reset: '重置',
    uploadNew: '上传新图片',
    downloadImage: '下载图片',
    // Errors
    errorTitle: '发生错误',
    tryAgain: '再试一次',
    errorNoImage: '没有加载要编辑的图片。',
    errorNoPrompt: '请输入您的编辑描述。',
    errorNoHotspot: '请点击图片选择一个要编辑的区域。',
    errorCropSelection: '请选择一个要裁剪的区域。',
    errorCropProcess: '无法处理裁剪。',
    errorFilterNoImage: '没有加载要应用滤镜的图片。',
    errorAdjustNoImage: '没有加载要进行调整的图片。',
    errorNoReference: '所选模型需要参考图片。',
    // Compare tooltip
    compareTooltip: '按住查看原图',

    // Adjustment Panel
    adjustmentPanelTitle: '应用专业级调整',
    adjustmentPanelPlaceholder: "或描述一项调整（例如，“将背景更改为森林”）",
    applyAdjustment: '应用调整',
    // Presets
    blurBackground: '模糊背景',
    enhanceDetails: '增强细节',
    warmerLighting: '暖色光照',
    studioLight: '影棚光效',

    // Filter Panel
    filterPanelTitle: '应用滤镜',
    filterPanelPlaceholder: "或描述一个自定义滤镜（例如，“80年代合成波光效”）",
    applyFilter: '应用滤镜',
    // Presets
    synthwave: '合成波',
    anime: '动漫风',
    lomo: 'Lomo',
    glitch: '故障艺术',

    // Crop Panel
    cropPanelTitle: '裁剪图片',
    cropPanelSubtitle: '在图片上点击并拖动以选择裁剪区域。',
    aspectRatio: '宽高比：',
    aspectFree: '自由',
    applyCrop: '应用裁剪',

    // Image Generator
    imageGeneratorTitle: '文生图',
    imageGeneratorSubtitle: '描述您能想象到的任何图像，让 AI 将其变为现实。',
    imageGeneratorPlaceholder: "例如，“一只戴着皇冠的雄伟狮子，照片级真实感，电影级光效”",
    generateImageButton: '生成图片',
    modelSelectorLabel: '模型',
    errorGeneratingImage: '生成图片时发生错误，请重试。',
    downloadGeneratedImage: '下载图片',
    generationModel: '生成模型',
    aspectRatioLabel: '宽高比',
    imagen4Description: '最适合照片级真实感和提示遵循。',
    geminiFlashDescription: '使用参考图片获取灵感。宽高比固定。',
    uploadReferenceImage: '参考图',
    clearImage: '清除',
  },
};