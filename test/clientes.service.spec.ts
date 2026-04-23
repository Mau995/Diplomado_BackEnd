import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ClientesService } from '../src/clientes/clientes.service';
import { Cliente } from '../src/clientes/entities/cliente.entity';
import { NotFoundException } from '@nestjs/common';

const mockClienteRepo = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOneBy: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('ClientesService', () => {
  let service: ClientesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ClientesService,
        {
          provide: getRepositoryToken(Cliente),
          useValue: mockClienteRepo,
        },
      ],
    }).compile();

    service = module.get<ClientesService>(ClientesService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('debe crear un cliente', async () => {
      const dto = { nombre: 'Juan', apellido: 'Perez' };
      const cliente = { id: 1, ...dto };
      mockClienteRepo.create.mockReturnValue(cliente);
      mockClienteRepo.save.mockResolvedValue(cliente);

      const result = await service.create(dto as any);
      expect(result).toEqual(cliente);
      expect(mockClienteRepo.create).toHaveBeenCalledWith(dto);
      expect(mockClienteRepo.save).toHaveBeenCalledWith(cliente);
    });
  });

  describe('findAll', () => {
    it('debe retornar una lista de clientes', async () => {
      const clientes = [{ id: 1, nombre: 'Juan', apellido: 'Perez' }];
      mockClienteRepo.find.mockResolvedValue(clientes);

      const result = await service.findAll();
      expect(result).toEqual(clientes);
    });
  });

  describe('findOne', () => {
    it('debe retornar un cliente por ID', async () => {
      const cliente = { id: 1, nombre: 'Juan', apellido: 'Perez' };
      mockClienteRepo.findOneBy.mockResolvedValue(cliente);

      const result = await service.findOne(1);
      expect(result).toEqual(cliente);
    });

    it('debe lanzar NotFoundException si el cliente no existe', async () => {
      mockClienteRepo.findOneBy.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('debe eliminar un cliente existente', async () => {
      const cliente = { id: 1, nombre: 'Juan', apellido: 'Perez' };
      mockClienteRepo.findOneBy.mockResolvedValue(cliente);
      mockClienteRepo.remove.mockResolvedValue(cliente);

      const result = await service.remove(1);
      expect(result).toEqual(cliente);
    });
  });
});
