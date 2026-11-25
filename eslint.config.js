'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );
const typescriptEslint = require( '@typescript-eslint/eslint-plugin' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	resources: [ 'resources/**' ],
	jest: [ 'tests/jest/**' ],
	qunit: [ 'tests/qunit/**' ],
	selenium: [ 'tests/selenium/**' ]
};

// Shared by resources and Jest tests (was resources/.eslintrc.json)
const resourcesConfig = [
	wikimedia( 'client', 'jquery', 'mediawiki' ),
	{
		// eslintrc loaded this plugin for all files
		plugins: {
			'@typescript-eslint': typescriptEslint
		},
		rules: {
			'jsdoc/no-undefined-types': 'off',
			'max-len': 'off',
			'@typescript-eslint/no-namespace': 'warn',
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{
					caughtErrorsIgnorePattern: '^_'
				}
			],
			'@typescript-eslint/no-explicit-any': 'warn'
		}
	}
];

module.exports = defineConfig( [
	globalIgnores( [
		'coverage/',
		'resources/ext.relatedArticles.lib/',
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// jest.config.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.resources,
		extends: [ resourcesConfig ]
	},

	// Tests
	{
		files: rootDirs.jest,
		extends: [ resourcesConfig, wikimedia( 'jest' ) ],
		languageOptions: {
			sourceType: 'commonjs'
		}
	},
	{
		files: rootDirs.qunit,
		extends: [ wikimedia( 'mediawiki/qunit' ) ]
	},
	{
		files: rootDirs.selenium,
		extends: [ wikimedia( 'selenium' ) ],
		languageOptions: {
			globals: {
				mw: 'readonly'
			}
		}
	}
] );
