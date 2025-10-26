module.exports = async ({ getNamedAccounts, deployments }) => {
  const { deploy } = deployments;
  const { deployer } = await getNamedAccounts();

  console.log("Deploying Ballot contract...");

  await deploy("Ballot", {
    from: deployer,
    args: [["Alice", "Bob", "Charlie"]],
    log: true,
  });

  console.log("✅ Ballot contract deployed successfully!");
};

module.exports.tags = ["Ballot"];
