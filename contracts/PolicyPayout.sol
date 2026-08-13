// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

interface IERC20 {
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function transfer(address to, uint256 amount) external returns (bool);
}

/// @notice Per-payment FXRP cap. Over-limit payments are held, never reverted.
contract PolicyPayout {
    IERC20 public immutable fxrp;
    address public owner;
    uint256 public maxPerPayment;

    event PayoutReleased(address indexed sender, address indexed recipient, uint256 amount);
    event PayoutHeld(address indexed sender, address indexed recipient, uint256 amount);
    event LimitUpdated(uint256 maxPerPayment);

    error NotOwner();
    error ZeroAddress();
    error ZeroAmount();
    error TransferFailed();

    constructor(address _fxrp, address _owner, uint256 _maxPerPayment) {
        if (_fxrp == address(0) || _owner == address(0)) revert ZeroAddress();
        fxrp = IERC20(_fxrp);
        owner = _owner;
        maxPerPayment = _maxPerPayment;
    }

    function setMaxPerPayment(uint256 nextLimit) external {
        if (msg.sender != owner) revert NotOwner();
        maxPerPayment = nextLimit;
        emit LimitUpdated(nextLimit);
    }

    /// @dev Pulls FXRP from the caller. Releases if `amount <= maxPerPayment`,
    /// otherwise keeps the tokens and emits PayoutHeld.
    function dispatch(address recipient, uint256 amount) external {
        if (recipient == address(0)) revert ZeroAddress();
        if (amount == 0) revert ZeroAmount();
        if (!fxrp.transferFrom(msg.sender, address(this), amount)) revert TransferFailed();

        if (amount <= maxPerPayment) {
            if (!fxrp.transfer(recipient, amount)) revert TransferFailed();
            emit PayoutReleased(msg.sender, recipient, amount);
        } else {
            emit PayoutHeld(msg.sender, recipient, amount);
        }
    }

    function releaseHeld(address recipient, uint256 amount) external {
        if (msg.sender != owner) revert NotOwner();
        if (recipient == address(0)) revert ZeroAddress();
        if (amount == 0) revert ZeroAmount();
        if (!fxrp.transfer(recipient, amount)) revert TransferFailed();
        emit PayoutReleased(msg.sender, recipient, amount);
    }
}
