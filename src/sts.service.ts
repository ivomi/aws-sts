import { Injectable } from '@angular/core';
import { GetSessionTokenCommand, STSClient } from '@aws-sdk/client-sts';

const REGION = 'us-east-1';

@Injectable({ providedIn: 'root' })
export class StsService {
  async getKey(
    keyId: string,
    secretKey: string,
    serial: string,
    token: string
  ) {
    const client = new STSClient({
      region: REGION,
      credentials: {
        accessKeyId: keyId,
        secretAccessKey: secretKey,
      },
    });

    try {
      const command = new GetSessionTokenCommand({
        SerialNumber: serial,
        TokenCode: token,
      });
      return {
        Credentials: (await client.send(command)).Credentials!,
        error: null,
      };
    } catch (err) {
      console.error(err);
      const error = err as Error;
      return { Credentials: null, error };
    }
  }
}
