import style from "./home.module.css";
import { BsSearch } from "react-icons/bs";

import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";

interface Coin {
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
  volumeUsd24Hr: string;
  vwap24Hr: string;
  fomatedPrice?: string;
  formatedMarket?: string;
  formatedV?: string;
}

interface DataProps {
  data: Coin[];
}

export default function Home() {
  const [inp, setInp] = useState("");
  const [coins, setCoins] = useState<Coin[]>([]);
  const [cnt, setCnt] = useState(10);
  const [load, setLoad] = useState(true);

  const apiKey = import.meta.env.VITE_API_KEY;

  const navigate = useNavigate();

  useEffect(() => {
    const getCoin = async () => {
      try {
        const response = await fetch(
          `https://rest.coincap.io/v3/assets?limit=${cnt}&offset=0&apiKey=${apiKey}`,
        );

        const data: DataProps = await response.json();
        const dataCoins = data.data;

        const price = Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        });

        const priceCompact = Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          notation: "compact",
        });

        const formatedResult = dataCoins.map((item) => {
          const formated = {
            ...item,
            fomatedPrice: price.format(Number(item.priceUsd)),
            formatedMarket: priceCompact.format(Number(item.marketCapUsd)),
            formatedV: priceCompact.format(Number(item.volumeUsd24Hr)),
          };

          return formated;
        });

        setCoins(formatedResult);
        setLoad(false);
      } catch (e) {
        console.log(e);
      }
    };

    getCoin();
  }, [apiKey, cnt]);

  function hadleSubmit(e: FormEvent) {
    e.preventDefault();

    if (inp === "") {
      return;
    }

    navigate(`detalhes/${inp}`);
  }

  if (load) {
    return <h1>Carregando</h1>;
  }

  return (
    <div className={style.container}>
      <form onSubmit={hadleSubmit}>
        <input
          type="text"
          placeholder="Digite uma moeda EX:Bitcoin"
          value={inp}
          onChange={(e) => setInp(e.target.value)}
        />
        <button type="submit">
          <BsSearch size={30} color="#fff" />
        </button>
      </form>

      <table>
        <thead>
          <tr className={style.tr2}>
            <th scope="col">Moeda</th>
            <th scope="col">Valor Mercado</th>
            <th scope="col">Preço</th>
            <th scope="col">Volume</th>
            <th scope="col">Mudança 24h</th>
          </tr>
        </thead>

        <tbody>
          {coins.length > 0 &&
            coins.map((item) => (
              <tr className={style.tr}>
                <td data-label="Moeda">
                  <div className={style.div}>
                    <Link to={`/detalhes/${item.id}`}>
                      <span>
                        {item.name} | {item.symbol}
                      </span>
                    </Link>
                  </div>
                </td>

                <td data-label="Valor Mercado">{item.formatedMarket}</td>

                <td data-label="Preço">{item.fomatedPrice}</td>

                <td data-label="Volume">{item.formatedV}</td>

                <td
                  data-label="Mudança (24h)"
                  className={Number(item.changePercent24Hr) > 0 ? style.plus : style.loss}
                >
                  <span>{Number(item.changePercent24Hr).toFixed(3)}</span>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      <button className={style.bntmore} onClick={() => setCnt(cnt + 10)}>
        Carregar mais
      </button>
    </div>
  );
}
