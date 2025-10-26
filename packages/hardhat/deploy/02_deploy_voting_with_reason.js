module.exports = async ({ getNamedAccounts, deployments }) => {
  const { deploy } = deployments;
  const { deployer } = await getNamedAccounts();

  await deploy("VotingWithReason", {
    from: deployer,
    args: [["Alice", "Bob", "Charlie"]],
    log: true,
  });
};

module.exports.tags = ["VotingWithReason"];
