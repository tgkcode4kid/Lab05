import React, { useEffect, useState } from "react";

interface Props {
  url: string;
  render: ({
    data,
    loading,
    error,
  }: {
    data: any;
    loading: boolean;
    error: any;
  }) => React.ReactNode;
}

export default function DataLoader({ url, render }: Props) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || err.toString());
        setLoading(false);
      });
  }, [url]);

  return <>{render({ data, loading, error })}</>;
}
