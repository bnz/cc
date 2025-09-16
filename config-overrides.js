const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = function override(config, env) {
  if (!config.output) {
    config.output = {};
  }
  config.entry = './src/index.tsx';
  config.output = {
    ...config.output, // copy all settings
    path: path.join(__dirname, '/build/'),
    filename: "plugin-build/js/bundle.js?v=" + new Date().getTime(),
    publicPath: process.env.REACT_APP_PUBLIC_PATH || '/',
  };

  config.devServer = {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    compress: true,
    port: 3000,
    historyApiFallback: true, // resolves error while refresh or access directly
    proxy: {
      '/': {
        secure: false,
      },
    },
  };
  config.module = {
    rules: [
      {
        test: /\.(ts|tsx|js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
            plugins: [
              '@babel/plugin-syntax-dynamic-import',
              '@babel/plugin-proposal-class-properties',
              '@babel/transform-runtime',
            ],
          },
        },
      },
      {
        test: /\.s[ac]ss$/i,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: { sourceMap: true },
          },
          {
            loader: 'sass-loader',
            options: { sourceMap: true },
          },
        ],
      },
      {
        test: /\.svg$/,
        loader: 'svg-inline-loader',
      },
      { test: /\.(png|jp(e*)g|svg)$/, loader: ['url-loader'] },
      {
        test: /\.(woff2?|ttf|eot|otf)(\?v=\d+\.\d+\.\d+)?$/,
        use: {
          loader: 'file-loader',
          options: {
            name: 'plugin-build/fonts/[name].[ext]',
          },
        },
      },
    ],
  };
  config.plugins.push(
    new HtmlWebpackPlugin({
      template: './public/index.html',
      filename: 'index.html',
    }),
  );
  config.optimization.splitChunks = {
    cacheGroups: { default: false },
  };
  config.optimization.runtimeChunk = false;
  return config;
};
