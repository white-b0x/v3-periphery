// SPDX-License-Identifier: GPL-2.0-or-later
import '@etcswap/v3-core/contracts/interfaces/IETCswapV3Pool.sol';

pragma solidity >=0.6.0;

import '../libraries/PoolTicksCounter.sol';

contract PoolTicksCounterTest {
    using PoolTicksCounter for IETCswapV3Pool;

    function countInitializedTicksCrossed(
        IETCswapV3Pool pool,
        int24 tickBefore,
        int24 tickAfter
    ) external view returns (uint32 initializedTicksCrossed) {
        return pool.countInitializedTicksCrossed(tickBefore, tickAfter);
    }
}
