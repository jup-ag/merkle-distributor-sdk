import { MerkleDistributor } from './src/merkleDistributorV1';
import { MERKLE_DISTRIBUTOR_PROGRAM_ID, getOrCreateATAInstruction, deriveClaimStatus } from './src/utils';
import { IDL } from './src/types/merkle_distributor';

export default MerkleDistributor;

export {
  IDL,
  // Constant
  MERKLE_DISTRIBUTOR_PROGRAM_ID,
  // Helper
  getOrCreateATAInstruction,
  deriveClaimStatus,
};

export type { UserResponse } from './src/merkleDistributorV1';
export type { MerkleDistributor as MerkleDistributorIDL } from './src/types/merkle_distributor';
export type { MerkleDistributorV2 as MerkleDistributorIDLV2 } from './src/types/merkle_distributorV2';
