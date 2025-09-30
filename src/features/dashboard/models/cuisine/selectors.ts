import { createSelector } from 'reselect';
import { RootState } from '../../../../store';

const selectCuisineState = (state: RootState) => (state as any).cuisines;

const selectCuisineEntities = createSelector(
  [selectCuisineState],
  (cuisines) => cuisines?.byId || {}
);

const selectCuisineIds = createSelector([selectCuisineState], (cuisines) => cuisines?.allIds || []);

const selectCuisines = createSelector([selectCuisineEntities, selectCuisineIds], (byId, ids) =>
  ids.map((id: string) => byId[id]).filter(Boolean)
);

export const selectors = {
  selectCuisines,
};
