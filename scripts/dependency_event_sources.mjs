// L-02/L-04 fallback catalog. Deployment-authenticated artifacts remain authoritative.
// Legacy event sources stay loaded separately for historical contract generations.
export const dependencyEventSources = Object.fromEntries(
  ["AccessControlFT", "CapacityCertificationSC", "CapacityIncrementalBatchSC", "CapacityProofSC", "DataVault", "DkgAttemptController", "FileRegistrationSC", "GuardianRegistry", "GuardianShareProof", "PartitionSnapshotProofSC", "ReputationManager", "RewardManager", "StakingManager", "StorageProofSC", "StorageReceiptDispute", "TElGv2", "VKEscrow", "VaultKeeperRegistry", "ZkDkgCoordinatorV2", "ZkDkgDisputeManager"].map(name => [name, [
    'event DependencyUpdated(bytes4 indexed setter, address indexed previousDependency, address indexed newDependency)',
  ]]),
);
dependencyEventSources.DkgAttemptController = [
  'event RegistryDependencyUpdated(address indexed previousDependency, address indexed newDependency)',
  'event EscrowDependencyUpdated(address indexed previousDependency, address indexed newDependency)',
];
dependencyEventSources.PartitionSnapshotProofSC.push(
  'event IncrementalBatchDependencyUpdated(address indexed previousDependency, address indexed newDependency)',
  'event CertificationHasherDependencyUpdated(address indexed previousDependency, address indexed newDependency)',
);
dependencyEventSources.ZkDkgDisputeManager.push(
  'event ProfileVerifierUpdated(uint8 indexed participantCount, uint8 indexed threshold, address previousVerifier, address indexed newVerifier)',
);
for (const name of ["CapacityProofSC", "DataVault", "FileRegistrationSC", "PartitionSnapshotProofSC", "StorageProofSC", "StorageReceiptDispute", "VKEscrow", "VaultKeeperRegistry"]) {
  dependencyEventSources[name].push(
    'event OwnershipTransferStarted(address indexed previousOwner, address indexed newOwner)',
    'event OwnershipTransferred(address indexed previousOwner, address indexed newOwner)',
  );
}
