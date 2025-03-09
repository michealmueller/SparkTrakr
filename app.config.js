const IS_DEV = process.env.APP_VARIANT === 'development';
const IS_PREVIEW = process.env.APP_VARIANT === 'preview';

const getUniqueIdentifier = () => {
  if (IS_DEV) {
    return 'com.mmueller.SparkTrakr.dev';
  }

  if (IS_PREVIEW) {
    return 'com.mmueller.SparkTrakr.preview';
  }

  return 'com.mmueller.SparkTrakr';
};

const getAppName = () => {
  if (IS_DEV) {
    return 'SparkTrakr (Dev)';
  }

  if (IS_PREVIEW) {
    return 'SparkTrakr (Preview)';
  }

  return 'SparkTrakr: Milage Tracking';
};

module.exports = ({ config }) => ({
  ...config,
  name: getAppName(),
  ios: {
    ...config.ios,
    bundleIdentifier: getUniqueIdentifier(),
  },
  android: {
    ...config.android,
    package: getUniqueIdentifier(),
  },
});
