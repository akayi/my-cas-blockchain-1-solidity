require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks: {
    localhost: {},
    ganache: {
      url: "http://127.0.0.1:7545",
      // chainId: 1337,
      accounts: [
        `1267fe58f15bf291a8e4ec9813a5ab1f9d5bed5a6e25ec955142768eff57dfda`,
      ],
    },
  },
};
