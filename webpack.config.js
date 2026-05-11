/**
 * External dependencies
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire( import.meta.url );
const RemoveEmptyScriptsPlugin = require( 'webpack-remove-empty-scripts' );
const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const projectRoot = path.dirname( fileURLToPath( import.meta.url ) );

export default {
	...defaultConfig,

	entry: {
		index: path.resolve( projectRoot, 'src/index.js' ),
		style: path.resolve( projectRoot, 'src/index.scss' ),
		editor: path.resolve( projectRoot, 'src/editor.scss' ),
	},

	resolve: {
		...defaultConfig.resolve,
		fullySpecified: false,
	},

	module: {
		...defaultConfig.module,
		rules: [
			{
				test: /\.js$/,
				resolve: {
					fullySpecified: false,
				},
			},
			...defaultConfig.module.rules,
		],
	},

	plugins: [
		...defaultConfig.plugins,

		new RemoveEmptyScriptsPlugin(),
	],
};
