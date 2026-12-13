'use server';

import type { ImageResponseOptions } from 'next/server';

import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export type OGImageFontOptions = NonNullable<ImageResponseOptions['fonts']>[number];

const NUNITO_FILES = {
  400: 'Nunito-Regular.ttf',
  700: 'Nunito-Bold.ttf'
} as const;

export const getNunito = async (weight: keyof typeof NUNITO_FILES): Promise<OGImageFontOptions> => {
  const data = await readFile(join(process.cwd(), 'src/og/fonts', NUNITO_FILES[weight]));
  return {
    data,
    style: 'normal',
    weight,
    name: 'Nunito'
  };
};
