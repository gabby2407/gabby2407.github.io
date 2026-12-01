import type { OpenSlideConfig } from '@open-slide/core';

const config: OpenSlideConfig = {
  base: process.env.BASE_PATH ?? '/',
};

export default config;
