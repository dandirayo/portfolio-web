# Stage 1: Build .NET 8 Web API
FROM mcr.microsoft.com/dotnet/sdk:8.0-alpine AS builder
WORKDIR /src

COPY backend-dotnet.csproj ./
RUN dotnet restore

COPY . .
RUN dotnet publish backend-dotnet.csproj -c Release -o /app/publish --no-restore

# Stage 2: Lightweight ASP.NET Core 8 Alpine runtime
FROM mcr.microsoft.com/dotnet/aspnet:8.0-alpine
WORKDIR /app

# Install icu-libs so MySQL/Pomelo & MailKit globalization works properly on Alpine
RUN apk add --no-cache icu-libs

ENV ASPNETCORE_ENVIRONMENT=Production
ENV DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=false
ENV DOTNET_GCServer=0
ENV DOTNET_GCHeapHardLimit=0x10000000

COPY --from=builder /app/publish .

USER app

EXPOSE 5050
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://127.0.0.1:5050/health/live >/dev/null || exit 1

ENTRYPOINT ["dotnet", "backend-dotnet.dll"]
