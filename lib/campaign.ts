export function getCurrencyDisplay(
  tokenTicker?: string,
  rewardCurrency?: string,
): string {
  if (!tokenTicker && rewardCurrency) {
    if (!rewardCurrency.startsWith("$")) {
      return "$" + rewardCurrency;
    }
    return rewardCurrency;
  }

  if (!tokenTicker && !rewardCurrency) {
    return "Unknown Currency";
  }

  if (!rewardCurrency) {
    if (tokenTicker) {
      if (!tokenTicker.startsWith("$")) {
        return "$" + tokenTicker;
      }
      return tokenTicker;
    }
    return "Unknown Currency";
  }

  if (rewardCurrency !== tokenTicker) {
    if (!rewardCurrency.startsWith("$")) {
      return "$" + rewardCurrency;
    }
    return rewardCurrency;
  }

  if (!tokenTicker.startsWith("$")) {
    return "$" + tokenTicker;
  }

  return tokenTicker;
}

export function formatTokenAmount(
  amount: number,
  tokenTicker?: string,
  rewardCurrency?: string,
): string {
  const currency = (rewardCurrency || "").toUpperCase();
  const ticker = (tokenTicker || "").toUpperCase();

  let decimals = 0;
  if (currency === "USDT") decimals = 2;
  else if (ticker) decimals = 1;
  if (ticker === "ETH") decimals = 5;
  if (ticker === "BTC") decimals = 7;

  return amount.toFixed(decimals);
}
