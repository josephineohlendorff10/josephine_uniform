import { createServerUniformContext } from "@uniformdev/canvas-next-rsc";

const testData = {
    "UniformResponses": {
        "SubscriberId": "1234",
        "CustomerName": "Text",
        "NoUsageBanner": "true",
        "ShipmentUndeliverableBanner": false,
        "InstallationIssueBanner": false,
        "pickUpAddress": {
            "street1": "Text",
            "city": " Text ",
            "countryCode": " Text",
            "country": " Text",
            "postCode": " Text"
        }
    }
}

export async function injectQuirks() {

  const context = await createServerUniformContext({
    quirks: {
      subscriberId: testData.UniformResponses.SubscriberId,
      xponentNoUsageBanner: testData.UniformResponses.NoUsageBanner,
      timestamp: new Date().toISOString(),
    }
  });

  return context;
}