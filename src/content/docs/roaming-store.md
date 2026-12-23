---
title: "Set up a store for roaming"
description: "Make a private S3 bucket for your roaming machines, give each Mac a key to it, and add it on your first Mac."
---

Make a private S3 bucket for your roaming machines, give each Mac a key to it, and add it on your first Mac.

Requires [OSMates Pro](/docs/editions#what-pro-adds).

## Choose a provider

A store is a bucket, or a prefix in one, at an S3-compatible provider. The provider has to refuse a write whose condition fails, so two Macs can't both take a machine. OSMates tests this before it keeps a store.

| Provider | Roaming settings show |
|---|---|
| Amazon S3 general purpose buckets, Cloudflare R2, Tigris, Scaleway, OVHcloud, IDrive e2 | The provider's name, which documents conditional writes |
| Another provider whose bucket passes the test | A store that passed the test |
| Google Cloud Storage, DigitalOcean Spaces, an S3 Multi-Region Access Point | Refused, whatever the test says |

The endpoint has to use HTTPS, except for a server on this Mac.

Don't use a bucket that copies writes between regions, such as a Tigris global or dual-region bucket. Don't give two Macs two replicas of one bucket either. OSMates can't tell either from your Mac. What a machine costs to keep in a store isn't measured yet.

## Make the bucket

- Make the bucket private. OSMates refuses a store that anyone can read.
- Keep the bucket for roaming alone, since some providers' keys reach a whole bucket.
- Turn versioning off, or add a lifecycle rule that deletes noncurrent versions.
- Add no other lifecycle rule. A rule that deletes or archives the store's objects loses them.
- Leave server-side encryption as the provider sets it. A Mac can't read an object encrypted with SSE-C, or with a KMS key its access key can't use. OSMates encrypts every object itself.

## Give each Mac an access key

Each Mac of the store has its own access key, so you can remove one Mac by deleting its key alone. Each key reads, writes, lists, and deletes objects in the bucket.

On Amazon S3, give each Mac an IAM user with this policy. Replace `osmates-roaming` with your bucket's name:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"],
      "Resource": "arn:aws:s3:::osmates-roaming/*"
    },
    {
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::osmates-roaming"
    }
  ]
}
```

OSMates sends every write with a condition. To refuse a write without one from any tool, add this bucket policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:PutObject",
      "Resource": "arn:aws:s3:::osmates-roaming/*",
      "Condition": {
        "Null": { "s3:if-none-match": "true", "s3:if-match": "true" },
        "Bool": { "s3:ObjectCreationOperation": "true" }
      }
    }
  ]
}
```

On Cloudflare R2, make an API token for each Mac with **Object Read & Write**, for this bucket only. The endpoint is `https://<account-id>.r2.cloudflarestorage.com` with your account ID, and the region is `auto`.

## Add the store on your first Mac

1. Choose **OSMates > Settings**, then click **Roaming** in the sidebar.
2. Click **Add Store**.
3. Enter a **Name** for the store, then its **Endpoint**, **Region**, and **Bucket**. To share the bucket with other stores, enter a **Prefix**.
4. Enter this Mac's **Access Key ID** and **Secret Access Key**, then click **Add Store**.
5. Choose **New Recovery Key**. Click **Copy Recovery Key**, and save the key in your password manager.
6. Click **Create Store**.

Turn on **Path-Style Addresses** for a bucket name with a dot, or an endpoint that's an IP address. Some providers' docs ask for it too. In Terminal, which asks for the secret access key and shows the recovery key:

```sh
osmates roam store add home --endpoint https://s3.eu-west-3.amazonaws.com --region eu-west-3 --bucket osmates-roaming --access-key-id <id>
```

The recovery key is 56 letters and digits, shown once and kept on no Mac. With it, any Mac joins the store without another Mac's approval and opens every machine in it. If every Mac of the store is lost, it's the only way back to the machines. To use a key you already have, such as this Mac's [own recovery key](/docs/recovery-key), choose **A Key I Have**, or add `--recovery-key`.

Next, [add your other Macs](/docs/roaming-macs#add-another-mac-to-a-store).

## If the store doesn't pass the test

OSMates says what failed. Fix it, then click **Test Store** in **Roaming** settings, or run `osmates roam store test home`.

| The message says | What to do |
|---|---|
| The store doesn't check the conditions of its writes | Use another provider from the table above. |
| The store lets anyone read its objects | Make the bucket private. |
| This Mac's clock is off | Click **Open Date & Time Settings**, and set the date and time automatically. |
| The store answered 403 or another status | Check the endpoint, region, bucket, and the access key's permissions. |
| Use path-style addressing | Turn on **Path-Style Addresses**, or add `--path-style`. |
| The store can't be reached | Check the Mac's connection. |
