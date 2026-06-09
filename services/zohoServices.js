const axios = require("axios");

const getAccessToken = async () => {
  console.log("CLIENT ID:", process.env.ZOHO_CLIENT_ID);
  console.log("REFRESH TOKEN:", process.env.ZOHO_REFRESH_TOKEN);

  const response = await axios.post(
    "https://accounts.zoho.in/oauth/v2/token",
    null,
    {
      params: {
        refresh_token:
          process.env.ZOHO_REFRESH_TOKEN,

        client_id:
          process.env.ZOHO_CLIENT_ID,

        client_secret:
          process.env.ZOHO_CLIENT_SECRET,

        grant_type:
          "refresh_token",
      },
    }
  );

  console.log("TOKEN RESPONSE:");
  console.log(response.data);

  return response.data.access_token;
};

const createZohoLead = async (leadData) => {

  const accessToken =
    await getAccessToken();
console.log("ACCESS TOKEN =", accessToken);
  const response =
    await axios.post(

      "https://www.zohoapis.in/crm/v2/Leads",

      {
        data: [
          {
            Last_Name:
              leadData.name,

            Email:
              leadData.email,

            Phone:
              leadData.phone,

            Description:
              leadData.message,
          },
        ],
      },

      {
        headers: {
          Authorization:
            `Zoho-oauthtoken ${accessToken}`,
          "Content-Type":
            "application/json",
        },
      }
    );

  return response.data;
};

module.exports = {
  createZohoLead,
};