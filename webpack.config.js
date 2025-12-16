import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === 'production';

const outputDir = isProduction ? 'dist' : 'dev';

export default {
  entry: {
    background: './src/service-worker/background.js'
  },
  output: {
    path: path.resolve(__dirname, outputDir),
    filename: '[name].js',
    module: false
  },
  devtool: isProduction ? false : 'source-map'
};
