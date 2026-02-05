import {
  abi as FACTORY_ABI,
  bytecode as FACTORY_BYTECODE,
} from '@etcswap/v3-core/artifacts/contracts/ETCswapV3Factory.sol/ETCswapV3Factory.json'
import { abi as FACTORY_V2_ABI, bytecode as FACTORY_V2_BYTECODE } from '@etcswap/v2-core/build/ETCswapV2Factory.json'
import { Fixture } from 'ethereum-waffle'
import { ethers, waffle } from 'hardhat'
import { IETCswapV3Factory, IWETC, MockTimeSwapRouter } from '../../typechain'

import WETC from '../contracts/WETC.json'
import { Contract } from '@ethersproject/contracts'
import { constants } from 'ethers'

const wethFixture: Fixture<{ wetc: IWETC }> = async ([wallet]) => {
  const wetc = (await waffle.deployContract(wallet, {
    bytecode: WETC.bytecode,
    abi: WETC.abi,
  })) as IWETC

  return { wetc }
}

export const v2FactoryFixture: Fixture<{ factory: Contract }> = async ([wallet]) => {
  const factory = await waffle.deployContract(
    wallet,
    {
      bytecode: FACTORY_V2_BYTECODE,
      abi: FACTORY_V2_ABI,
    },
    [constants.AddressZero]
  )

  return { factory }
}

const v3CoreFactoryFixture: Fixture<IETCswapV3Factory> = async ([wallet]) => {
  return (await waffle.deployContract(wallet, {
    bytecode: FACTORY_BYTECODE,
    abi: FACTORY_ABI,
  })) as IETCswapV3Factory
}

export const v3RouterFixture: Fixture<{
  wetc: IWETC
  factory: IETCswapV3Factory
  router: MockTimeSwapRouter
}> = async ([wallet], provider) => {
  const { wetc } = await wethFixture([wallet], provider)
  const factory = await v3CoreFactoryFixture([wallet], provider)

  const router = (await (await ethers.getContractFactory('MockTimeSwapRouter')).deploy(
    factory.address,
    wetc.address
  )) as MockTimeSwapRouter

  return { factory, wetc, router }
}
