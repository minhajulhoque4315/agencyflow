export class CmsConfigurationError extends Error {
  constructor() {
    super("CMS database configuration is missing.");
    this.name = "CmsConfigurationError";
  }
}

export class CmsContentMissingError extends Error {
  constructor() {
    super("CMS homepage content is missing.");
    this.name = "CmsContentMissingError";
  }
}
