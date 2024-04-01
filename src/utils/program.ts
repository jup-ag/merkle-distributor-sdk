import * as anchor from '@coral-xyz/anchor';
import { Program, web3 } from '@coral-xyz/anchor';

import { IDL as MerkleDistributorIDL, MerkleDistributor } from '../types/merkle_distributor';
import { IDLV2 as MerkleDistributorIDLV2, MerkleDistributorV2 } from '../types/merkle_distributor_v2';

export function createMerkleDistributorProgram(provider: anchor.Provider) {
  const program = new Program<MerkleDistributor>(MerkleDistributorIDL, MERKLE_DISTRIBUTOR_PROGRAM_ID, provider);

  return program;
}
export function createMerkleDistributorProgramV2(provider: anchor.Provider) {
  const program = new Program<MerkleDistributorV2>(MerkleDistributorIDLV2, MERKLE_DISTRIBUTOR_PROGRAM_IDV2, provider);

  return program;
}

export const MERKLE_DISTRIBUTOR_PROGRAM_ID = new web3.PublicKey('meRjbQXFNf5En86FXT2YPz1dQzLj4Yb3xK8u1MVgqpb');
export const MERKLE_DISTRIBUTOR_PROGRAM_IDV2 = new web3.PublicKey('DiSLRwcSFvtwvMWSs7ubBMvYRaYNYupa76ZSuYLe6D7j');
