import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import "./index.css";

interface CoinDetails {
  changePercent24Hr: string;
  explorer: string;
  id: string;
  marketCapUsd: string;
  maxSupply: string;
  name: string;
  priceUsd: string;
  rank: string;
  supply: string;
  symbol: string;
  tokens: Record<string, unknown>;
  volumeUsd24Hr: string;
  vwap24Hr: string;
}

interface DataProps {
  data: CoinDetails;
}

export default function Details() {
  const { id } = useParams();

  const [coin, setCoin] = useState<CoinDetails | null>(null);

  const navigate = useNavigate();
  const apiKey = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    async function getCoin() {
      try {
        const response = await fetch(`https://rest.coincap.io/v3/assets/${id}?apiKey=${apiKey}`);

        const data: DataProps = await response.json();

        setCoin(data.data);
        console.log(data.data);
      } catch (error) {
        console.log(error);
        navigate("/");
      }
    }

    getCoin();
  }, [id, apiKey, navigate]);

  if (!coin) {
    return <h1>Carregando...</h1>;
  }

  return (
    <div className="detalhesContainer">
      <h1>
        {coin.name} | {coin.symbol}
      </h1>
      <section>
        <p>Preço: ${Number(coin.priceUsd).toFixed(2)}</p>
        <p>Preço de mercado: ${Number(coin.marketCapUsd).toLocaleString()}</p>
        <p>
          Mudança no ultimo dia (24h): {Number(coin.changePercent24Hr).toFixed(2)}%{" "}
          {Number(coin.changePercent24Hr) < 0 ? "⬇" : "⬆"}
        </p>
        <p>
          <a href={coin.explorer} target="_blank" rel="noreferrer" className="btn">
            Abrir Explorer
          </a>
        </p>
      </section>
      <button onClick={() => navigate("/")}>Voltar para a home  </button>
    </div>
  );
}
