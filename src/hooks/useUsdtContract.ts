import { Contract, ethers } from "ethers";
import { useEffect, useState } from "react";
import erc20Abi from "../abi";

export const useUsdtContract = (
  provider: ethers.BrowserProvider | ethers.AbstractProvider | null
) => {
  const [usdtContract, setUsdtContract] = useState<Contract>();
  // symbols, decimals, totalsupply
  const [symbol, setSymbol] = useState<string>();
  const [decimals, setDecimals] = useState<number>(0);
  const [totalSupply, setTotalSupply] = useState<bigint>(0n);
  const [name, setName] = useState<string>();
  const [userAddress, setUserAddress] = useState<string>("");
  const [userBalance, setUserBalance] = useState<bigint>(0n);
  const [allowanceAmount, setAllowanceAmount] = useState<bigint>(0n);
  const [spenderAddress, setSpenderAddress] = useState<string>("");

  useEffect(() => {
    setUsdtContract(
      new Contract(
        "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
        erc20Abi,
        provider
      )
    );
  }, [provider]);

  useEffect(() => {
    async function run() {
      if (usdtContract === undefined) return;
      const decimals = Number(await usdtContract.decimals());
      setSymbol(await usdtContract.symbol());
      setDecimals(decimals);
      setTotalSupply(await usdtContract.totalSupply());
      setName(await usdtContract.name());
    }
    run();
  }, [usdtContract]);

  useEffect(() => {
    async function getUserBalance() {
      if (usdtContract === undefined || !userAddress) return;
      try {
        const balance = await usdtContract.balanceOf(userAddress);
        setUserBalance(balance);
      } catch (error) {
        setUserBalance(0n);
      }
    }
    getUserBalance();
  }, [usdtContract, userAddress]);

  useEffect(() => {
    async function getAllowance() {
      if (usdtContract === undefined || !userAddress || !spenderAddress) return;
      try {
        const allowance = await usdtContract.allowance(userAddress, spenderAddress);
        setAllowanceAmount(allowance);
      } catch (error) {
        setAllowanceAmount(0n);
      }
    }
    getAllowance();
  }, [usdtContract, userAddress, spenderAddress]);

  return { 
    usdtContract, 
    symbol, 
    decimals, 
    totalSupply, 
    name,
    userAddress,
    setUserAddress,
    userBalance,
    spenderAddress,
    setSpenderAddress,
    allowanceAmount
  };
};
