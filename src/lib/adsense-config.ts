export function adsenseClient(value: string | undefined) {
  const client = value?.trim() ?? "";
  return /^ca-pub-\d{16}$/.test(client) && !/^ca-pub-0{16}$/.test(client) ? client : "";
}
export function adsTxt(client: string) {
  const valid = adsenseClient(client);
  return valid ? `google.com, ${valid.replace("ca-", "")}, DIRECT, f08c47fec0942fa0\n` : null;
}
