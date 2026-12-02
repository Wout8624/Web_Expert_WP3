// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#database-services
import type { Params } from '@feathersjs/feathers'
import { MongoDBService } from '@feathersjs/mongodb'
import type { MongoDBAdapterParams, MongoDBAdapterOptions } from '@feathersjs/mongodb'

import type { Application } from '../../declarations'
import type { Vault, VaultData, VaultPatch, VaultQuery } from './vault.schema'

export type { Vault, VaultData, VaultPatch, VaultQuery }

export interface VaultParams extends MongoDBAdapterParams<VaultQuery> {}

// By default calls the standard MongoDB adapter service methods but can be customized with your own functionality.
export class VaultService<ServiceParams extends Params = VaultParams> extends MongoDBService<
  Vault,
  VaultData,
  VaultParams,
  VaultPatch
> {}

export const getOptions = (app: Application): MongoDBAdapterOptions => {
  return {
    paginate: app.get('paginate'),
    Model: app.get('mongodbClient').then(db => db.collection('vault'))
  }
}
