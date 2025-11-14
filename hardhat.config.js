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
        //Owner
        `0x1267fe58f15bf291a8e4ec9813a5ab1f9d5bed5a6e25ec955142768eff57dfda`,
        //Spender
        `0x6ee776a17a5891a9895ec8e5f91401789723a79e55c661b6f15120a7bb7eebb4`
      ],
    },
  },
};
