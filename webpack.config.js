const path = require('path');
const htmlWebpackPlugin = require('html-webpack-plugin');
const { Script } = require('vm');

module.exports = {
    mode: 'development',
    devtool: 'inline-source-map',
    entry: './src/index.js',
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true,
    },
    devtool: 'eval-source-map',

    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },
            {
                test: /\.(png|jpg|jpeg|gif|svg)$/i,
                type: 'asset/resource',
            },
        ],
    },

    plugins: [
        new htmlWebpackPlugin({
            title: 'Webpack Setup',
            template: './src/index.html',
            filename: 'index.html',
        })
    ],
    devServer: {
        static: './dist',
        hot: true,
        open: true,
    },
};