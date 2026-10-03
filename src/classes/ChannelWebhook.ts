import { DataEditWebhook } from "stoat-api";

import type { ChannelWebhookCollection } from "../collections/ChannelWebhookCollection.js";
import { hydrate } from "../hydration/index.js";

import type { Channel } from "./Channel.js";
import type { File } from "./File.js";

/**
 * Channel Webhook Class
 */
export class ChannelWebhook {
  readonly #collection: ChannelWebhookCollection;
  readonly id: string;

  /**
   * Construct Channel Webhook
   * @param collection Collection
   * @param id Webhook
   */
  constructor(collection: ChannelWebhookCollection, id: string) {
    this.#collection = collection;
    this.id = id;
  }

  /**
   * Whether this object exists
   */
  get $exists(): boolean {
    return !!this.#collection.getUnderlyingObject(this.id).id;
  }

  /**
   * Webhook name
   */
  get name(): string {
    return this.#collection.getUnderlyingObject(this.id).name;
  }

  /**
   * Webhook avatar
   */
  get avatar(): File | undefined {
    return this.#collection.getUnderlyingObject(this.id).avatar;
  }

  /**
   * Webhook avatar URL
   */
  get avatarURL(): string | undefined {
    return this.#collection
      .getUnderlyingObject(this.id)
      .avatar?.createFileURL();
  }

  /**
   * Channel ID this webhook belongs to
   */
  get channelId(): string {
    return this.#collection.getUnderlyingObject(this.id).channelId;
  }

  /**
   * Channel this webhook belongs to
   */
  get channel(): Channel | undefined {
    return this.#collection.client.channels.get(
      this.#collection.getUnderlyingObject(this.id).channelId,
    );
  }

  /**
   * Secret token for sending messages to this webhook.
   * Undefined when this object was loaded from an endpoint that omits it.
   */
  get token(): string | undefined {
    return this.#collection.getUnderlyingObject(this.id).token;
  }

  /**
   * Edit this webhook
   */
  async edit(data: DataEditWebhook): Promise<void> {
    const token = this.token;
    const webhook = await this.#collection.client.api.patch(
      token
        ? `/webhooks/${this.id as ""}/${token as ""}`
        : `/webhooks/${this.id as ""}`,
      data,
    );

    this.#collection.updateUnderlyingObject(
      this.id,
      hydrate("channelWebhook", webhook, this.#collection.client),
    );
  }

  /**
   * Delete this webhook
   */
  async delete(): Promise<void> {
    const token = this.token;
    await this.#collection.client.api.delete(
      token
        ? `/webhooks/${this.id as ""}/${token as ""}`
        : `/webhooks/${this.id as ""}`,
    );

    this.#collection.delete(this.id);
  }
}
