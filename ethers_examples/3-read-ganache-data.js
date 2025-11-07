const { ethers } = require("ethers");
const myContractABI = require("../artifacts/contracts/MyContract.sol/MyContract.json").abi; // Load only the ABI field from the JSON

const provider = new ethers.JsonRpcProvider('http://127.0.0.1:7545');
const address = '0xC54d7B9532e7FF52a937a50a7B69FC6079Ad0055' // adress du contract dans Ganech
    
const main = async () => {
    
    const signer = await provider.getSigner(0); // 0 refers to the first account in Ganache
    const myContract = new ethers.Contract(address, myContractABI, signer)

    // Get the current default value
    const currentValue = await myContract.get();
    console.log("Current value:", currentValue);
     // Get the current default value

    

    // Set a new value (requires a transaction)
    const tx = await myContract.set("bar");
    await tx.wait(); // Wait for the transaction to be mined
    console.log("New value set to 'foo'");
    
    // afficher la nouvelle valeur...
    const currentValue1 = await myContract.get();
    console.log("New value:", currentValue1);

    // Exercise #2: Find how many ethers the account is holding
    const accountAddress = "0x75f88e0E97c055E5301B01e27786F589973C1840";

    // Get balance in wei
    const balanceWei = await provider.getBalance(accountAddress);
    console.log("Balance in wei:", balanceWei.toString());

    // Convert balance to ether
    //const balanceEther = ethers.formatEther(balanceWei);
    //console.log(`Balance of account ${accountAddress}: ${balanceEther}');

    
}

main()