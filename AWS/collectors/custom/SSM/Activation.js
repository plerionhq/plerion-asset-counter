import {
  SSMClient,
  paginateDescribeActivations,
} from "@aws-sdk/client-ssm";
import { updateResourceTypeCounter } from "../../../utils/index.js";

export const query = async (AWS_MAPPING, serviceName, resourceType, region) => {
  let resources = [];
  const client = new SSMClient({ region });
  for await (const page of paginateDescribeActivations({ client }, {})) {
    const { ActivationList: activations } = page;
    resources.push(...(activations || []));
  }
  const resourceCount = resources.length;
  updateResourceTypeCounter(
    AWS_MAPPING,
    serviceName,
    resourceType,
    resourceCount,
  );
  AWS_MAPPING.total += resourceCount;
};
