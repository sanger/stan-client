import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import LabwareScanner, { useLabwareContext } from '../../../../src/components/labwareScanner/LabwareScanner';
import { getById, scanLabware } from '../../../generic/utilities';
import React from 'react';
import { plateFactory } from '../../../../src/lib/factories/labwareFactory';
import { LabwareFlaggedFieldsFragment, LabwareState } from '../../../../src/types/sdk';
import '@testing-library/jest-dom';
import LabwareScanTable from '../../../../src/components/labwareScanPanel/LabwareScanPanel';
import columns from '../../../../src/components/dataTableColumns/labwareColumns';
import { MemoryRouter } from 'react-router';
import { enableMapSet } from 'immer';
import { server } from '../../../../src/mocks/server';
import { graphql, HttpResponse } from 'msw';
import { createFlaggedLabware } from '../../../../src/mocks/handlers/flagLabwareHandlers';

beforeEach(() => {
  enableMapSet();
});
afterEach(() => {
  cleanup();
});

describe('LabwareScannaer', () => {
  describe('On Mount', () => {
    it('displays location and labware scan inputs', async () => {
      let { container } = render(<LabwareScanner enableLocationScanner={true}>{}</LabwareScanner>);

      expect(screen.getByText('Location:')).toBeVisible();
      expect(screen.getByText('Labware:')).toBeVisible();
      expect(getById(container, 'locationScanInput')).toBeVisible();
      expect(getById(container, 'labwareScanInput')).toBeVisible();
      expect(screen.getAllByTestId('input')).toHaveLength(2);
    });
    it('does not displays location scan inputs', async () => {
      let { container } = render(<LabwareScanner enableLocationScanner={false}>{}</LabwareScanner>);
      expect(screen).not.toContain('Labware:');
      expect(screen).not.toContain('Location:');
      expect(getById(container, 'locationScanInput')).not.toBeInTheDocument();
      expect(getById(container, 'labwareScanInput')).toBeVisible();
      expect(screen.getAllByTestId('input')).toHaveLength(1);
    });
  });
  describe('on Entering value', () => {
    it('displays entered value in location scanner', async () => {
      act(() => {
        render(<LabwareScanner enableLocationScanner={true}>{}</LabwareScanner>);
      });
      expect(screen.getAllByTestId('input')).toHaveLength(2);
      const input = screen.getAllByTestId('input')[0] as HTMLInputElement;
      await waitFor(() => {
        fireEvent.change(input, { target: { value: '123' } });
      });
      expect(input).toHaveValue('123');
    });
    it('displays entered value in labware scanner', async () => {
      act(() => {
        render(<LabwareScanner enableLocationScanner={true}>{}</LabwareScanner>);
      });
      expect(screen.getAllByTestId('input')).toHaveLength(2);
      const input = screen.getAllByTestId('input')[1] as HTMLInputElement;
      await waitFor(() => {
        fireEvent.change(input, { target: { value: '123' } });
      });
      expect(input).toHaveValue('123');
    });
  });

  describe('on Providing children', () => {
    const List = () => {
      const { labwares, removeLabware } = useLabwareContext();
      return (
        <ul data-testid={'list'}>
          {labwares.map((lw, indx) => (
            <li data-testid={'list-item'} key={indx}>
              {lw.barcode}
              <button
                data-testid={'removeButton'}
                onClick={() => removeLabware(lw.barcode)}
                className="text-red-500 font-bold underline"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      );
    };
    it('displays child components', async () => {
      act(() => {
        render(
          <LabwareScanner enableLocationScanner={true}>
            <List />
          </LabwareScanner>
        );
      });
      expect(screen.getByTestId('list')).toBeVisible();
    });
    it('displays contextual information on entering value in labware scanner', async () => {
      const inputLabware = plateFactory.build({ barcode: 'STAN-3111' }) as LabwareFlaggedFieldsFragment;
      const labware: LabwareFlaggedFieldsFragment = { ...inputLabware, barcode: inputLabware.barcode ?? '' };

      act(() => {
        render(
          <LabwareScanner enableLocationScanner={true} initialLabwares={[labware]}>
            <List />
          </LabwareScanner>
        );
      });
      expect(screen.getAllByTestId('input')).toHaveLength(2);
      const listItem = screen.getByTestId('list-item');
      expect(listItem).toBeVisible();
      expect(listItem).toHaveTextContent('STAN-3111');
      expect(screen.getByTestId('removeButton')).toBeVisible();
    });
    it('removes labware on remove button click', async () => {
      const inputLabware = plateFactory.build({ barcode: 'STAN-3111' }) as LabwareFlaggedFieldsFragment;
      const labware: LabwareFlaggedFieldsFragment = { ...inputLabware, barcode: inputLabware.barcode ?? '' };

      act(() => {
        render(
          <LabwareScanner enableLocationScanner={true} initialLabwares={[labware]}>
            <List />
          </LabwareScanner>
        );
      });
      await waitFor(() => {
        fireEvent.click(screen.getByTestId('removeButton'));
      });
      expect(screen.queryByTestId('list-item')).not.toBeInTheDocument();
      expect(screen).not.toContain('STAN-3111');
    });
  });
  describe('on enabling flagged labware check', () => {
    describe('on adding labwareScanPanel as children', () => {
      it('displays the scanned labware barcode as flagged link ', async () => {
        const { getByRole, getByTestId } = render(
          <MemoryRouter>
            <LabwareScanner enableFlaggedLabwareCheck={true}>
              <LabwareScanTable columns={[columns.barcode(), columns.externalName()]} />
            </LabwareScanner>
          </MemoryRouter>
        );
        await act(async () => {
          await scanLabware('STAN-3100');
        });
        await waitFor(() => {
          expect(getByRole('table')).toBeVisible();
          expect(getByTestId('flag-icon')).toBeVisible();
          expect(getByRole('link')).toHaveTextContent('STAN-3100');
        });
      });
    });
    describe('when setting the scanner with initially flagged labware', () => {
      it('displays the flagged labware barcode as flagged link ', async () => {
        const labware = [
          {
            ...(plateFactory.build({ barcode: 'STAN-3100' }) as LabwareFlaggedFieldsFragment),
            flagged: true
          },
          {
            ...(plateFactory.build({ barcode: 'STAN-1234' }) as LabwareFlaggedFieldsFragment),
            flagged: false
          }
        ];
        const { getByRole, getAllByRole } = render(
          <MemoryRouter>
            <LabwareScanner enableFlaggedLabwareCheck initialLabwares={labware}>
              <LabwareScanTable columns={[columns.barcode(), columns.externalName()]} />
            </LabwareScanner>
          </MemoryRouter>
        );
        await waitFor(() => {
          expect(getByRole('table')).toBeVisible();
          expect(getByRole('table').querySelectorAll('tbody tr')).toHaveLength(2);
          expect(getAllByRole('link')).toHaveLength(1);
          expect(getByRole('link')).toHaveTextContent('STAN-3100');
        });
      });
    });
  });
});

describe('LabwareScanner rejectFrozen', () => {
  it('shows frozen error when rejectFrozen=true and frozen labware is scanned', async () => {
    server.use(
      graphql.query('FindFlaggedLabware', () =>
        HttpResponse.json({
          data: {
            labwareFlagged: {
              ...createFlaggedLabware('STAN-3000'),
              state: LabwareState.Frozen
            }
          }
        })
      )
    );

    render(
      <MemoryRouter>
        <LabwareScanner enableFlaggedLabwareCheck>
          <div />
        </LabwareScanner>
      </MemoryRouter>
    );

    await scanLabware('STAN-3000');

    await waitFor(() => {
      expect(
        screen.getByText('Labware STAN-3000 is frozen and cannot be used for this operation.')
      ).toBeInTheDocument();
    });
  });

  it('rejects frozen labware when rejectFrozen is not set', async () => {
    server.use(
      graphql.query('FindFlaggedLabware', () =>
        HttpResponse.json({
          data: {
            labwareFlagged: {
              ...createFlaggedLabware('STAN-3000'),
              state: LabwareState.Frozen
            }
          }
        })
      )
    );

    render(
      <MemoryRouter>
        <LabwareScanner enableFlaggedLabwareCheck>
          <div />
        </LabwareScanner>
      </MemoryRouter>
    );

    await scanLabware('STAN-3000');

    await waitFor(() => {
      expect(
        screen.getByText('Labware STAN-3000 is frozen and cannot be used for this operation.')
      ).toBeInTheDocument();
    });
  });

  describe('when locked is set by the parent after a labware is added', () => {
    const LockAfterOne = () => {
      const [count, setCount] = React.useState(0);
      return (
        <LabwareScanner locked={count === 1} onChange={(labwares) => setCount(labwares.length)}>
          {}
        </LabwareScanner>
      );
    };
    it('disables the scan input', async () => {
      render(
        <React.StrictMode>
          <LockAfterOne />
        </React.StrictMode>
      );
      await scanLabware('STAN-100');
      await waitFor(() => expect(screen.getByTestId('input')).toBeDisabled());
    });
  });
});
