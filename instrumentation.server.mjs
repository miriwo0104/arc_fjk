import * as Sentry from "@sentry/remix";

Sentry.init({
    dsn: "https://10240b0dae977315a68699157d6802a9@o4507570388271104.ingest.us.sentry.io/4507570401640448",
    tracesSampleRate: 1,
    autoInstrumentRemix: true
})