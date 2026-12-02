// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'
import checkPermissions from 'feathers-permissions'

import {
    vaultDataValidator,
    vaultPatchValidator,
    vaultQueryValidator,
    vaultResolver,
    vaultExternalResolver,
    vaultDataResolver,
    vaultPatchResolver,
    vaultQueryResolver
} from './vault.schema'

import type { Application } from '../../declarations'
import { VaultService, getOptions } from './vault.class'

export const vaultPath = 'vault'
export const vaultMethods: Array<keyof VaultService> = ['find', 'get', 'create', 'patch', 'remove']

export * from './vault.class'
export * from './vault.schema'

// only users with 'admin' in their permissions array get through this hook
// 'as any' because the types of feathers-permissions are made for Feathers 4 (the code works fine)
const onlyAdmin = checkPermissions({ roles: ['admin'] }) as any

// A configure function that registers the service and its hooks via `app.configure`
export const vault = (app: Application) => {
    // Register our service on the Feathers application
    app.use(vaultPath, new VaultService(getOptions(app)), {
        // A list of all methods this service exposes externally
        methods: vaultMethods,
        // You can add additional custom events to be sent to clients here
        events: []
    })
    // Initialize hooks
    app.service(vaultPath).hooks({
        around: {
            all: [
                authenticate('jwt'),
                schemaHooks.resolveExternal(vaultExternalResolver),
                schemaHooks.resolveResult(vaultResolver)
            ]
        },
        before: {
            all: [schemaHooks.validateQuery(vaultQueryValidator), schemaHooks.resolveQuery(vaultQueryResolver)],
            find: [],
            get: [],
            create: [
                onlyAdmin,
                schemaHooks.validateData(vaultDataValidator),
                schemaHooks.resolveData(vaultDataResolver)
            ],
            patch: [
                onlyAdmin,
                schemaHooks.validateData(vaultPatchValidator),
                schemaHooks.resolveData(vaultPatchResolver)
            ],
            remove: [onlyAdmin]
        },
        after: {
            all: []
        },
        error: {
            all: []
        }
    })
}

// Add this service to the service type index
declare module '../../declarations' {
    interface ServiceTypes {
        [vaultPath]: VaultService
    }
}