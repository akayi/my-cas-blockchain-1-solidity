/* const { ethers } = require('hardhat')
const { expect } = require('chai')

describe('Token', async() => {
    it('has a name', async() => {
        // Fetch Token contract from blockchain
        const Token = await ethers.getContractFactory('Token')
        const token = await Token.deploy()

        // Read the token name
        const name = await token.name()

        // Check token name is correct
        expect(name).to.equal('My Token')
    })
    it('has a symbol', async() => {
        // Fetch Token contract from blockchain
        const Token = await ethers.getContractFactory('Token')
        const token = await Token.deploy()

        // Read the token name
        const symbol = await token.symbol()

        // Check token name is correct
        expect(symbol).to.equal('TKT')
    })

    it('has a decimal', async() => {
        // Fetch Token contract from blockchain
        const Token = await ethers.getContractFactory('Token')
        const token = await Token.deploy()

        // Read the token name
        const symbol = await token.symbol()

        // Check token name is correct
        expect(symbol).to.equal('TKT')
    })
}) */