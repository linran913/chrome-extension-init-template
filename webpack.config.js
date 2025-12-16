import path from 'path';
import { fileURLToPath } from 'url';
import CopyPlugin from 'copy-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === 'production';

const outputDir = isProduction ? 'dist' : 'dev';

export default {
  entry: {
    background: './src/service-worker/background.js',
    content: './src/content/content.js'
  },
  output: {
    path: path.resolve(__dirname, outputDir),
    filename: '[name].js',
    module: false
  },
  devtool: isProduction ? false : 'source-map',
  plugins: [
    new CopyPlugin({
      patterns: [
        {
          from: 'src/manifest.json',
          to: 'manifest.json'
        },
        { from: 'src/popup/index.html', to: 'popup.html' },
        { from: 'src/sidepanel/index.html', to: 'side-panel.html' },
        { from: 'public/assets', to: 'public/assets' }
      ]
    })
  ]
};
