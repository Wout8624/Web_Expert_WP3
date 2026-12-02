// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import { ObjectIdSchema } from '@feathersjs/typebox'
import type { Static } from '@feathersjs/typebox'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { VaultService } from './vault.class'

// Main data model schema
export const vaultSchema = Type.Object(
  {
    _id: ObjectIdSchema(),
    text: Type.String()
  },
  { $id: 'Vault', additionalProperties: false }
)
export type Vault = Static<typeof vaultSchema>
export const vaultValidator = getValidator(vaultSchema, dataValidator)
export const vaultResolver = resolve<VaultQuery, HookContext<VaultService>>({})

export const vaultExternalResolver = resolve<Vault, HookContext<VaultService>>({})

// Schema for creating new entries
export const vaultDataSchema = Type.Pick(vaultSchema, ['text'], {
  $id: 'VaultData'
})
export type VaultData = Static<typeof vaultDataSchema>
export const vaultDataValidator = getValidator(vaultDataSchema, dataValidator)
export const vaultDataResolver = resolve<VaultData, HookContext<VaultService>>({})

// Schema for updating existing entries
export const vaultPatchSchema = Type.Partial(vaultSchema, {
  $id: 'VaultPatch'
})
export type VaultPatch = Static<typeof vaultPatchSchema>
export const vaultPatchValidator = getValidator(vaultPatchSchema, dataValidator)
export const vaultPatchResolver = resolve<VaultPatch, HookContext<VaultService>>({})

// Schema for allowed query properties
export const vaultQueryProperties = Type.Pick(vaultSchema, ['_id', 'text'])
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
