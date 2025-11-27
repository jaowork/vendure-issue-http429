import { PluginCommonModule, Type, VendurePlugin } from '@vendure/core';

import { JAO_TEST_PLUGIN_OPTIONS } from './constants';
import { PluginInitOptions } from './types';

@VendurePlugin({
    imports: [PluginCommonModule],
    providers: [{ provide: JAO_TEST_PLUGIN_OPTIONS, useFactory: () => JaoTestPlugin.options }],
    configuration: config => {
        // Plugin-specific configuration
        // such as custom fields, custom permissions,
        // strategies etc. can be configured here by
        // modifying the `config` object.
        return config;
    },
    compatibility: '^3.0.0',
    dashboard: './dashboard/index.tsx'
})
export class JaoTestPlugin {
    static options: PluginInitOptions;

    static init(options: PluginInitOptions): Type<JaoTestPlugin> {
        this.options = options;
        return JaoTestPlugin;
    }
}
