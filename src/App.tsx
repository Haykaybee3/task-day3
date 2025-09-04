import { useEffect, useState } from "react";
import "./App.css";
import { ethereum_window } from "./iEth";
import { ethers, Network } from "ethers";
import { useUsdtContract } from "./hooks/useUsdtContract";
import { formatUnits } from "ethers";

const detectProviderAndSigner = async () => {
  let signer = null;
  let provider;

  if (!ethereum_window) {
    console.log("MetaMask not installed; using read-only defaults");
    provider = ethers.getDefaultProvider("https://arb1.arbitrum.io/rpc");
  } else {
    provider = new ethers.BrowserProvider(ethereum_window);
    signer = await provider.getSigner();
  }

  return [provider, signer];
};

function App() {
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [provider, setProvider] = useState<
    ethers.BrowserProvider | ethers.AbstractProvider | null
  >(null);
  const [network, setNetwork] = useState<Network>();

  const { 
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
  } = useUsdtContract(provider);

  useEffect(() => {
    detectProviderAndSigner().then((result) => {
      const [_provider, _signer] = result as [ethers.BrowserProvider | ethers.AbstractProvider, ethers.JsonRpcSigner | null];
      setProvider(_provider);
      setSigner(_signer);
    });
  }, []);

  useEffect(() => {
    async function getNetwork() {
      if (provider) {
        const _network = await provider.getNetwork();
        return _network;
      } else {
        return undefined;
      }
    }

    getNetwork().then((_network) => setNetwork(_network));
  }, [provider]);

  return (
    <>
      <h1>Our Demo</h1>
      <p>Name: {name}</p>
      <p>Symbol: {symbol}</p>
      <p>decimals: {decimals}</p>
      <p>Total Supply: {formatUnits(totalSupply, decimals)}</p>
      
      <div style={{ marginTop: "20px" }}>
        <h3>User Balance</h3>
        <input
          type="text"
          placeholder="Enter user address"
          value={userAddress}
          onChange={(e) => setUserAddress(e.target.value)}
          style={{ width: "400px", padding: "8px", marginBottom: "10px" }}
        />
        <p>Balance: {userAddress ? formatUnits(userBalance, decimals) : "Enter address"}</p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Allowance</h3>
        <input
          type="text"
          placeholder="Enter spender address"
          value={spenderAddress}
          onChange={(e) => setSpenderAddress(e.target.value)}
          style={{ width: "400px", padding: "8px", marginBottom: "10px" }}
        />
        <p>Allowance: {userAddress && spenderAddress ? formatUnits(allowanceAmount, decimals) : "Enter both addresses"}</p>
      </div>
    </>
  );
}

export default App;
