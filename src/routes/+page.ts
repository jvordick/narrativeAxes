import { csvParse } from 'd3-dsv';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
  const response = await fetch('https://docs.google.com/spreadsheets/d/e/2PACX-1vQ2MWOzqH09bCPnf1Hv9WGuMuIFE_-fPbmI81B70KhYSj8Ipu1EB0bs4gSPw59MDG6_rJ6-u0veGA9Z/pub?gid=0&single=true&output=csv');
  const csvText = await response.text();

  const parsedData = csvParse(csvText, (row) => ({
    ...row,
  }));

//   console.log(parsedData)

  return {
    rows: parsedData
  };
};
