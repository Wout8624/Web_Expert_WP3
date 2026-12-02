// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax, StringEnum } from '@feathersjs/typebox'
import { ObjectIdSchema } from '@feathersjs/typebox'
import type { Static } from '@feathersjs/typebox'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { VaultService } from './vault.class'

// the stats every item has, all numbers between 0 and 100
export const statsSchema = Type.Object(
    {
        attack: Type.Integer({ minimum: 0, maximum: 100 }),
        defence: Type.Integer({ minimum: 0, maximum: 100 }),
        health: Type.Integer({ minimum: 0, maximum: 100 })
    },
    { additionalProperties: false }
)

// Main data model schema
export const vaultSchema = Type.Object(
    {
        _id: ObjectIdSchema(),
        name: Type.String({ minLength: 2, maxLength: 40 }),
        itemClass: StringEnum(['weapon', 'defence', 'potion']),
        rarity: StringEnum(['common', 'uncommon', 'rare', 'epic', 'legendary']),
        stats: statsSchema,
        quantity: Type.Integer({ minimum: 0, maximum: 999 }),
        description: Type.Optional(Type.String({ maxLength: 200 })),
        createdAt: Type.Number(),
        updatedAt: Type.Number()
    },
    { $id: 'Vault', additionalProperties: false }
)
export type Vault = Static<typeof vaultSchema>
export const vaultValidator = getValidator(vaultSchema, dataValidator)
export const vaultResolver = resolve<Vault, HookContext<VaultService>>({})

export const vaultExternalResolver = resolve<Vault, HookContext<VaultService>>({})

// Schema for creating new entries
export const vaultDataSchema = Type.Pick(
    vaultSchema,
    ['name', 'itemClass', 'rarity', 'stats', 'quantity', 'description'],
    { $id: 'VaultData' }
)
export type VaultData = Static<typeof vaultDataSchema>
export const vaultDataValidator = getValidator(vaultDataSchema, dataValidator)
export const vaultDataResolver = resolve<Vault, HookContext<VaultService>>({
    createdAt: async () => Date.now(),
    updatedAt: async () => Date.now()
})

// Schema for updating existing entries (every field is optional here)
export const vaultPatchSchema = Type.Partial(vaultDataSchema, {
    $id: 'VaultPatch'
})
export type VaultPatch = Static<typeof vaultPatchSchema>
export const vaultPatchValidator = getValidator(vaultPatchSchema, dataValidator)
export const vaultPatchResolver = resolve<Vault, HookContext<VaultService>>({
    updatedAt: async () => Date.now()
})

// Schema for allowed query properties
export const vaultQueryProperties = Type.Pick(vaultSchema, ['_id', 'name', 'itemClass', 'rarity', 'quantity'])
export const vaultQuerySchema = Type.Intersect(
    [
        querySyntax(vaultQueryProperties),
        // Add additional query properties here
        Type.Object({}, { additionalProperties: false })
    ],
    { additionalProperties: false }
)
export type VaultQuery = Static<typeof vaultQuerySchema>
export const vaultQueryValidator = getValidator(vaultQuerySchema, queryValidator)
export const vaultQueryResolver = resolve<VaultQuery, HookContext<VaultService>>({})