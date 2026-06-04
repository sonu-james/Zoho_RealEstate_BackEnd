const axios = require("axios");

const getAccessToken = async () => {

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

  return response.data.access_token;
};

const createZohoLead = async (leadData) => {

  const accessToken =
    await getAccessToken();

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