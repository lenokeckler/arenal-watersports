"use client";

import Button from "@/app/components/button/Button";
import { BUTTON } from "@/app/components/button/constants";
import FormField from "@/app/components/form-field/FormField";
import { FORM_FIELD_VARIANT } from "@/app/components/form-field/constants/FormFieldVariant.constants";
import FormSubmitButton from "@/app/components/form-submit-button/FormSubmitButton";
import Link from "@/app/components/link/Link";
import {
  AUTOCAPITALIZE,
  AUTOCOMPLETE,
  INPUT_MODE,
} from "@/app/components/form-field/constants/InputTypes.constants";
import { MATERIAL_ICON_NAME } from "@/app/components/icons/material-icon/constants/MaterialIconName.constants";
import {
  API,
  ARIA_ROLE,
  BOOLEAN,
  BUTTON_TYPES,
  INPUT_TYPES,
  PATHS,
  STRING,
  WORKER_LIST_QUERY_PARAMETER,
} from "@/app/constants";
import { WORKER_LIST_COPY } from "../constants/WorkerListCopy.constants";
import { WORKER_LIST_FILTER_DOM_ID } from "../constants/WorkerListFilterDomId.constants";
import {
  WORKER_LIST_ROLE_FILTER_OPTIONS,
  WORKER_LIST_STATUS_FILTER_OPTIONS,
} from "../constants/WorkerListFilterOptions.constants";
import type { WorkerListFiltersProps } from "../models/WorkerListFiltersProps.interface";
import {
  WORKER_LIST_FILTERS_CLEAR_CLASS,
  WORKER_LIST_FILTERS_FORM_CLASS,
  WORKER_LIST_FILTERS_QUERY_CLASS,
  WORKER_LIST_FILTERS_SELECT_SIZE_CLASS,
  WORKER_LIST_FILTERS_SUBMIT_CLASS,
  WORKER_LIST_FILTERS_TOGGLE_CLASS,
  resolveWorkerListFilterFieldClass,
} from "../styles/WorkerListFilters.styles";
import { useWorkerListFiltersViewModel } from "../hooks/useWorkerListFiltersViewModel";

const WorkerListFilters = ({
  search,
}: WorkerListFiltersProps): React.JSX.Element => {
  const {
    handleChange,
    handleToggleFilters,
    hasCriteria,
    isFiltersOpen,
    values,
  } = useWorkerListFiltersViewModel({ search });

  return (
    <form
      action={PATHS.ADMINISTRATION.WORKERS}
      aria-label={WORKER_LIST_COPY.SEARCH_REGION_LABEL}
      className={WORKER_LIST_FILTERS_FORM_CLASS}
      method={API.METHODS.GET}
      role={ARIA_ROLE.SEARCH}
    >
      <div className={WORKER_LIST_FILTERS_QUERY_CLASS}>
        <FormField
          autoCapitalize={AUTOCAPITALIZE.NONE}
          autoComplete={AUTOCOMPLETE.OFF}
          id={WORKER_LIST_FILTER_DOM_ID.QUERY}
          inputMode={INPUT_MODE.SEARCH}
          label={WORKER_LIST_COPY.SEARCH_LABEL}
          labelSuffix={STRING.Empty}
          name={WORKER_LIST_QUERY_PARAMETER.QUERY}
          onChange={handleChange}
          placeholder={WORKER_LIST_COPY.SEARCH_PLACEHOLDER}
          spellCheck={false}
          type={INPUT_TYPES.TEXT}
          value={values.query ?? STRING.Empty}
          variant={FORM_FIELD_VARIANT.GLASS}
        />
      </div>
      <Button
        type={BUTTON_TYPES.BUTTON}
        variant={BUTTON.BASE}
        aria-expanded={isFiltersOpen}
        className={WORKER_LIST_FILTERS_TOGGLE_CLASS}
        onClick={handleToggleFilters}
      >
        {WORKER_LIST_COPY.FILTERS_TOGGLE}
      </Button>
      <div
        className={resolveWorkerListFilterFieldClass(
          isFiltersOpen
        )}
      >
        <FormField
          id={WORKER_LIST_FILTER_DOM_ID.BASE_ROLE}
          label={WORKER_LIST_COPY.FILTER_ROLE_LABEL}
          labelSuffix={STRING.Empty}
          name={WORKER_LIST_QUERY_PARAMETER.ROLE}
          onChange={handleChange}
          options={[...WORKER_LIST_ROLE_FILTER_OPTIONS]}
          selectSizeClassName={
            WORKER_LIST_FILTERS_SELECT_SIZE_CLASS
          }
          type={INPUT_TYPES.SELECT}
          value={values.baseRole ?? STRING.Empty}
          variant={FORM_FIELD_VARIANT.GLASS}
        />
      </div>
      <div
        className={resolveWorkerListFilterFieldClass(
          isFiltersOpen
        )}
      >
        <FormField
          id={WORKER_LIST_FILTER_DOM_ID.STATUS}
          label={WORKER_LIST_COPY.FILTER_STATUS_LABEL}
          labelSuffix={STRING.Empty}
          name={WORKER_LIST_QUERY_PARAMETER.STATUS}
          onChange={handleChange}
          options={[...WORKER_LIST_STATUS_FILTER_OPTIONS]}
          selectSizeClassName={
            WORKER_LIST_FILTERS_SELECT_SIZE_CLASS
          }
          type={INPUT_TYPES.SELECT}
          value={values.status ?? STRING.Empty}
          variant={FORM_FIELD_VARIANT.GLASS}
        />
      </div>
      <div className={WORKER_LIST_FILTERS_SUBMIT_CLASS}>
        <FormSubmitButton
          icon={MATERIAL_ICON_NAME.SEARCH}
          isPending={BOOLEAN.FALSE.value}
          label={WORKER_LIST_COPY.FILTER_APPLY}
          pendingLabel={
            WORKER_LIST_COPY.FILTER_APPLY_PENDING
          }
        />
        {hasCriteria && (
          <Link
            href={PATHS.ADMINISTRATION.WORKERS}
            className={WORKER_LIST_FILTERS_CLEAR_CLASS}
          >
            {WORKER_LIST_COPY.FILTER_CLEAR}
          </Link>
        )}
      </div>
    </form>
  );
};

export default WorkerListFilters;
