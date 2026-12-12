import {
  FindIfOpExistsQuery,
  FindIfOpExistsQueryVariables,
  GetRunNamesQuery,
  GetRunNamesQueryVariables,
  QcLabwareRequest,
  RecordQcLabwareMutation,
  RecordQcLabwareMutationVariables
} from '../../../src/types/sdk';
import { HttpResponse } from 'msw';
import { selectOption, shouldHaveOption, shouldOptionsHaveLength } from '../shared/customReactSelect.cy';
import commentRepository from '../../../src/mocks/repositories/commentRepository';

describe('Atera Run QC', () => {
  const comments = commentRepository
    .findAll()
    .filter((comment) => comment.category === 'Atera run QC' && comment.enabled);

  const scan = (barcode: string) => {
    cy.get('#labwareScanInput').type(`${barcode}{enter}`);
  };

  before(() => {
    cy.visit('/lab/atera_run_qc');
  });

  describe('On load', () => {
    it('displays the correct title', () => {
      cy.get('h1').should('have.text', 'Atera Run QC');
    });
    it('does not display the run details', () => {
      cy.findByText('Run Details').should('not.exist');
    });
  });

  describe('When labware is scanned', () => {
    context('when it has no Atera run', () => {
      before(() => {
        cy.msw().then(({ worker, graphql }) => {
          worker.use(
            //No Atera run is recorded on STAN-3115
            graphql.query<FindIfOpExistsQuery, FindIfOpExistsQueryVariables>('FindIfOpExists', ({ variables }) => {
              return HttpResponse.json({
                data: { opExists: variables.operationType === 'Atera run' && variables.barcode !== 'STAN-3115' }
              });
            })
          );
        });
        scan('STAN-3115');
      });
      it('shows an error', () => {
        cy.findByText('No Atera Run recorded for STAN-3115.').should('be.visible');
      });
      it('does not add it', () => {
        cy.findByRole('cell', { name: 'STAN-3115' }).should('not.exist');
        cy.findByText('Run Details').should('not.exist');
      });
    });

    context('when two labware of one run are scanned', () => {
      before(() => {
        scan('STAN-3111');
        scan('STAN-3112');
      });
      it('lists their barcodes only', () => {
        cy.findByRole('cell', { name: 'STAN-3111' }).should('be.visible');
        cy.findByRole('cell', { name: 'STAN-3112' }).should('be.visible');
        //The barcode and the remove button
        cy.get('thead th').should('have.length', 2);
      });
      it('displays the run details', () => {
        cy.findByText('Run Details').should('be.visible');
        cy.findByTestId('workNumber').should('be.visible');
        cy.findByTestId('runName').should('be.visible');
        cy.findByTestId('completion').should('be.visible');
        cy.findByTestId('comments').should('be.visible');
        cy.findByTestId('terminated').should('be.visible');
      });
      it('offers the run names the labware share', () => {
        //The empty option and the three run names
        shouldOptionsHaveLength('runName', 4);
      });
    });

    context('when a labware of another run is scanned', () => {
      before(() => {
        cy.msw().then(({ worker, graphql }) => {
          worker.use(
            //STAN-3113 is in another run; the mock gives the others three runs
            graphql.query<GetRunNamesQuery, GetRunNamesQueryVariables>('GetRunNames', ({ variables }) => {
              return HttpResponse.json({
                data: {
                  runNames:
                    variables.barcode === 'STAN-3113' ? ['Other run'] : ['Run Name 1', 'Run Name 2', 'Run Name 3']
                }
              });
            })
          );
        });
        selectOption('runName', 'Run Name 1');
        scan('STAN-3113');
      });
      it('warns that the labware are not from one run', () => {
        cy.findByText('The scanned labware have no run name in common, so they are not from one run.').should(
          'be.visible'
        );
      });
      it('clears the run name', () => {
        cy.findByTestId('runName').within(() => {
          cy.findByText('Run Name 1').should('not.exist');
        });
      });
    });

    context('when four labware are scanned', () => {
      before(() => {
        scan('STAN-3114');
      });
      it('lists the four labware', () => {
        cy.get('tbody tr').should('have.length', 4);
      });
      it('disables the scanner', () => {
        cy.get('#labwareScanInput').should('be.disabled');
      });
    });

    context('when the labware of another run is removed', () => {
      before(() => {
        cy.findByRole('row', { name: /STAN-3113/ }).within(() => {
          cy.findByTestId('removeButton').click();
        });
      });
      it('removes it from the list', () => {
        cy.findByRole('cell', { name: 'STAN-3113' }).should('not.exist');
        cy.get('tbody tr').should('have.length', 3);
      });
      it('no longer warns', () => {
        cy.findByText('The scanned labware have no run name in common, so they are not from one run.').should(
          'not.exist'
        );
      });
      it('enables the scanner', () => {
        cy.get('#labwareScanInput').should('be.enabled');
      });
    });
  });

  describe('Completion Time', () => {
    it('starts at the current date', () => {
      cy.findByTestId('completion').should('contain.value', new Date().toISOString().split('T')[0]);
    });
    context('when a future date is entered', () => {
      before(() => {
        cy.findByLabelText('Completion Time').clear().type('2075-01-01T10:00').blur();
      });
      it('shows an error', () => {
        cy.findByText('Please select a date and time on or before current time').should('be.visible');
      });
    });
  });

  describe('Comments', () => {
    it('offers the Atera run QC comments', () => {
      comments.forEach((comment) => {
        shouldHaveOption('comments', comment.text);
      });
    });
  });

  describe('Save button', () => {
    before(() => {
      fillInForm();
    });
    it('is enabled when the run details are filled in', () => {
      cy.findByRole('button', { name: 'Save' }).should('be.enabled');
    });
    context('when no run name is selected', () => {
      before(() => {
        selectOption('runName', '');
      });
      it('is disabled', () => {
        cy.findByRole('button', { name: 'Save' }).should('be.disabled');
      });
      it('shows an error', () => {
        cy.findByText('Run Name is a required field').should('be.visible');
      });
      after(() => {
        selectOption('runName', 'Run Name 2');
      });
    });
    context('when no SGP number is selected', () => {
      before(() => {
        selectOption('workNumber', '');
      });
      it('is disabled', () => {
        cy.findByRole('button', { name: 'Save' }).should('be.disabled');
      });
      after(() => {
        selectOption('workNumber', 'SGP1008');
      });
    });
  });

  describe('On save', () => {
    before(() => {
      cy.findByTestId('terminated').check();
    });

    context('when there is a server error', () => {
      before(() => {
        cy.msw().then(({ worker, graphql }) => {
          worker.use(
            graphql.mutation<RecordQcLabwareMutation, RecordQcLabwareMutationVariables>('RecordQCLabware', () => {
              return HttpResponse.json({
                errors: [
                  {
                    message: 'Exception while fetching data (/recordQCLabware) : The request could not be validated.',
                    extensions: {
                      problems: ['1 labware that was part of run Run Name 2 is missing from this request.']
                    }
                  }
                ]
              });
            })
          );
        });
        cy.findByRole('button', { name: 'Save' }).click();
      });
      it('shows the error', () => {
        cy.findByText('1 labware that was part of run Run Name 2 is missing from this request.').should('be.visible');
      });
    });

    context('when there is no server error', () => {
      let request: QcLabwareRequest | undefined;
      before(() => {
        cy.msw().then(({ worker, graphql }) => {
          worker.use(
            graphql.mutation<RecordQcLabwareMutation, RecordQcLabwareMutationVariables>(
              'RecordQCLabware',
              ({ variables }) => {
                request = variables.request;
                return HttpResponse.json({ data: { recordQCLabware: { operations: [{ id: 1 }] } } });
              }
            )
          );
        });
        cy.findByRole('button', { name: 'Save' }).click();
      });
      it('shows a success message with a Store button', () => {
        cy.findByText('Atera Run QC recorded on all labware').should('be.visible');
        cy.findByRole('button', { name: 'Store' }).should('be.visible');
      });
      it('records Atera run QC, terminated early', () => {
        cy.wrap(null).should(() => {
          expect(request).to.include({ operationType: 'Atera run QC', terminated: true });
        });
      });
      it('sends the run details with each labware', () => {
        cy.wrap(null).should(() => {
          expect(request!.labware).to.deep.equal(
            ['STAN-3111', 'STAN-3112', 'STAN-3114'].map((barcode) => ({
              barcode,
              workNumber: 'SGP1008',
              runName: 'Run Name 2',
              completion: '2020-01-01 10:00:00',
              comments: [comments[0].id]
            }))
          );
        });
      });
    });
  });

  /**Fill in all the run details**/
  function fillInForm() {
    cy.findByTestId('completion').clear().type('2020-01-01T10:00').blur();
    selectOption('workNumber', 'SGP1008');
    selectOption('runName', 'Run Name 2');
    selectOption('comments', comments[0].text);
  }
});
