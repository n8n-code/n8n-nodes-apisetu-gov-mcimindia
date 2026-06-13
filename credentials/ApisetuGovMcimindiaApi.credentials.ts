import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovMcimindiaApi implements ICredentialType {
        name = 'N8nDevApisetuGovMcimindiaApi';

        displayName = 'Apisetu Gov Mcimindia API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovMcimindia/apisetu-gov-mcimindia.svg', dark: 'file:../nodes/ApisetuGovMcimindia/apisetu-gov-mcimindia.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/mcimindia/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/mcimindia/v3',
                        description: 'The base URL of your Apisetu Gov Mcimindia API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
