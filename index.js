import fetch from "node-fetch";

export async function getPrayerTimes({ zone }) {
  const year = new Date().getFullYear();
  const month = new Date().getMonth() + 1;
  const url = `https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat&zone=${zone}&year=${year}&month=${month}`;
  const res = await fetch(url);
  return await res.json();
}
