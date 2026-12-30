using DawesRollViewerAPI.Context;
using DawesRollViewerAPI.Interface;
using DawesRollViewerAPI.Model;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using System.Data.SqlTypes;
using System.Linq;

namespace DawesRollViewerAPI.Repository
{
    public class DawesRollViewerRepository : IDawesRollViewerRepository
    {
        public DawesRollViewerAPIDataContext _appDbContext;


        public DawesRollViewerRepository(DawesRollViewerAPIDataContext appDbContext)
        {
            this._appDbContext = appDbContext;
        }

        public async Task<Indian> GetIndianByID(int? IndianID, string TribeRelationship)
        {
            try
            {
                var creek = _appDbContext.Creek.Select(x => new Indian
                {
                    ID = x.ID,
                    Page = x.Page,
                    Tribe = x.Tribe,
                    LastName = x.LastName,
                    FirstName = x.FirstName,
                    MiddleName = x.MiddleName,
                    Age = x.Age,
                    Year = x.Year,
                    Source = x.Source,
                    TribeRelationship = x.TribeRelationship
                });
                var cherokee = _appDbContext.Cherokee.Select(x => new Indian
                {
                    ID = x.ID,
                    Page = x.Page,
                    Tribe = x.Tribe,
                    LastName = x.LastName,
                    FirstName = x.FirstName,
                    MiddleName = x.MiddleName,
                    Age = x.Age,
                    Year = x.Year,
                    Source = x.Source,
                    TribeRelationship = x.TribeRelationship
                });
                var choctaw = _appDbContext.Choctaw.Select(x => new Indian
                {
                    ID = x.ID,
                    Page = x.Page,
                    Tribe = x.Tribe,
                    LastName = x.LastName,
                    FirstName = x.FirstName,
                    MiddleName = x.MiddleName,
                    Age = x.Age,
                    Year = x.Year,
                    Source = x.Source,
                    TribeRelationship = x.TribeRelationship
                });
                var chickasaw = _appDbContext.Chickasaw.Select(x => new Indian
                {
                    ID = x.ID,
                    Page = x.Page,
                    Tribe = x.Tribe,
                    LastName = x.LastName,
                    FirstName = x.FirstName,
                    MiddleName = x.MiddleName,
                    Age = x.Age,
                    Year = x.Year,
                    Source = x.Source,
                    TribeRelationship = x.TribeRelationship
                });
                var seminole = _appDbContext.Seminole.Select(x => new Indian
                {
                    ID = x.ID,
                    Page = x.Page,
                    Tribe = x.Tribe,
                    LastName = x.LastName,
                    FirstName = x.FirstName,
                    MiddleName = x.MiddleName,
                    Age = x.Age,
                    Year = x.Year,
                    Source = x.Source,
                    TribeRelationship = x.TribeRelationship
                });
                var catawba = _appDbContext.Catawba.Select(x => new Indian
                {
                    ID = x.ID,
                    Tribe = x.Tribe,
                    LastName = x.LastName,
                    FirstName = x.FirstName,
                    MiddleName = x.MiddleName,
                    Age = x.Age,
                    Year = x.Year,
                    Source = x.Source
                });
                var guionMiller = _appDbContext.GuionMiller.Select(x => new Indian
                {
                    ID = x.ID,
                    Page = x.Page,
                    Tribe = x.Tribe,
                    LastName = x.LastName,
                    FirstName = x.FirstName,
                    MiddleName = x.MiddleName,
                    Age = x.Age,
                    Year = x.Year,
                    Source = x.Source,
                    TribeRelationship = x.TribeRelationship
                });
                return await creek
                    ?.Concat(cherokee)
                    ?.Concat(choctaw)
                    ?.Concat(chickasaw)
                    ?.Concat(seminole)
                    ?.Concat(catawba)
                    ?.Concat(guionMiller)
                    ?.Where(x => x.ID == IndianID && x.TribeRelationship == TribeRelationship)
                    ?.FirstOrDefaultAsync();
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public async Task<Cherokee> GetCherokeeIndianByID(int? IndianID, string TribeRelationship)
        {
            try
            {
                return await _appDbContext.Cherokee
                    ?.Where(e => e.ID == IndianID && e.TribeRelationship == TribeRelationship)
                    ?.FirstOrDefaultAsync();
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public async Task<Choctaw> GetChoctawIndianByID(int? IndianID, string TribeRelationship)
        {
            try
            {
                return await _appDbContext.Choctaw
                    ?.Where(e => e.ID == IndianID && e.TribeRelationship == TribeRelationship)
                    ?.FirstOrDefaultAsync();
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public async Task<Chickasaw> GetChickasawIndianByID(int? IndianID, string TribeRelationship)
        {
            try
            {
                return await _appDbContext.Chickasaw
                      ?.Where(e => e.ID == IndianID && e.TribeRelationship == TribeRelationship)
                      ?.FirstOrDefaultAsync();
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public async Task<Creek> GetCreekIndianByID(int? IndianID, string TribeRelationship)
        {
            try
            {
                return await _appDbContext.Creek
                    ?.Where(e => e.ID == IndianID && e.TribeRelationship == TribeRelationship)
                    ?.FirstOrDefaultAsync();
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public async Task<Seminole> GetSeminoleIndianByID(int? IndianID, string TribeRelationship)
        {
            try
            {
                return await _appDbContext.Seminole
                   ?.Where(e => e.ID == IndianID && e.TribeRelationship == TribeRelationship)
                   ?.FirstOrDefaultAsync();
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public async Task<Catawba> GetCatawbaIndianByID(int? IndianID, string TribeRelationship)
        {
            try
            {
                return await _appDbContext.Catawba
                    ?.Where(e => e.ID == IndianID && e.TribeRelationship == TribeRelationship)
                    ?.FirstOrDefaultAsync();
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public async Task<GuionMiller> GetGuionMillerIndianByID(int? IndianID, string TribeRelationship)
        {
            try
            {
                return await _appDbContext.GuionMiller
                    ?.Where(e => e.ID == IndianID && e.TribeRelationship == TribeRelationship)
                    ?.FirstOrDefaultAsync();
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public async Task<List<Cherokee>> GetAllCherokeeIndians()
        {
            return await _appDbContext.Cherokee
                            ?.OrderBy(x => x.Page).ThenBy(x => x.ID)
                            ?.ToListAsync();
        }

        public async Task<List<Chickasaw>> GetAllChickasawIndians()
        {
            return await _appDbContext.Chickasaw
                            ?.OrderBy(x => x.Page).ThenBy(x => x.ID)
                            ?.ToListAsync();
        }

        public async Task<List<Choctaw>> GetAllChoctawIndians()
        {
            return await _appDbContext.Choctaw
                          ?.OrderBy(x => x.Page).ThenBy(x => x.ID)          
                          ?.ToListAsync(); 
        }

        public async Task<List<Creek>> GetAllCreekIndians()
        {
            return await _appDbContext.Creek
                          ?.OrderBy(x => x.Page).ThenBy(x => x.ID)
                          ?.ToListAsync();
        }

        public async Task<List<Catawba>> GetAllCatawbaIndians()
        {
            return await _appDbContext.Catawba
                            ?.OrderBy(x => x.Page).ThenBy(x => x.ID)
                            ?.ToListAsync();
        }

        public async Task<List<GuionMiller>> GetAllGuionMillerIndians()
        {
            return await _appDbContext.GuionMiller
                            ?.OrderBy(x => x.Page).ThenBy(x => x.ID)
                            ?.ToListAsync();
        }

        public async Task<List<Indian>> GetAllIndians()
        {
            var creek = _appDbContext.Creek.Select(x => new Indian 
            { 
              ID = x.ID, 
              Page = x.Page,
              Tribe = x.Tribe, 
              LastName = x.LastName, 
              FirstName = x.FirstName, 
              MiddleName = x.MiddleName, 
              Age= x.Age, 
              Year= x.Year, 
              Source= x.Source,
              TribeRelationship = x.TribeRelationship
            });
            var cherokee = _appDbContext.Cherokee.Select(x => new Indian
            {
                ID = x.ID,
                Page = x.Page,
                Tribe = x.Tribe,
                LastName = x.LastName,
                FirstName = x.FirstName,
                MiddleName = x.MiddleName,
                Age = x.Age,
                Year = x.Year,
                Source = x.Source,
                TribeRelationship = x.TribeRelationship
            });
            var choctaw = _appDbContext.Choctaw.Select(x => new Indian
            {
                ID = x.ID,
                Page = x.Page,
                Tribe = x.Tribe,
                LastName = x.LastName,
                FirstName = x.FirstName,
                MiddleName = x.MiddleName,
                Age = x.Age,
                Year = x.Year,
                Source = x.Source,
                TribeRelationship = x.TribeRelationship
            });
            var chickasaw = _appDbContext.Chickasaw.Select(x => new Indian
            {
                ID = x.ID,
                Page = x.Page,
                Tribe = x.Tribe,
                LastName = x.LastName,
                FirstName = x.FirstName,
                MiddleName = x.MiddleName,
                Age = x.Age,
                Year = x.Year,
                Source = x.Source,
                TribeRelationship = x.TribeRelationship
            });
            var seminole = _appDbContext.Seminole.Select(x => new Indian
            {
                ID = x.ID,
                Page = x.Page,
                Tribe = x.Tribe,
                LastName = x.LastName,
                FirstName = x.FirstName,
                MiddleName = x.MiddleName,
                Age = x.Age,
                Year = x.Year,
                Source = x.Source,
                TribeRelationship = x.TribeRelationship
            });
            var catawba = _appDbContext.Catawba.Select(x => new Indian
            {
                ID = x.ID,
                Page = x.Page,
                Tribe = x.Tribe,
                LastName = x.LastName,
                FirstName = x.FirstName,
                MiddleName = x.MiddleName,
                Age = x.Age,
                Year = x.Year,
                Source = x.Source,
                TribeRelationship = x.TribeRelationship
            });
            var guionMiller = _appDbContext.GuionMiller.Select(x => new Indian
            {
                ID = x.ID,
                Page = x.Page,
                Tribe = x.Tribe,
                LastName = x.LastName,
                FirstName = x.FirstName,
                MiddleName = x.MiddleName,
                Age = x.Age,
                Year = x.Year,
                Source = x.Source,
                TribeRelationship = x.TribeRelationship
            });
            return await creek
               ?.Concat(cherokee)
               ?.Concat(choctaw)
               ?.Concat(chickasaw)
               ?.Concat(seminole)
               ?.Concat(catawba)
               ?.Concat(guionMiller)
               ?.OrderBy(x => x.Page).ThenBy(x => x.ID)
               ?.ToListAsync();
        }

        public async Task<List<Seminole>> GetAllSeminoleIndians()
        {
            return await _appDbContext.Seminole
                            ?.OrderBy(x => x.Page).ThenBy(x => x.ID)
                            ?.ToListAsync();
        }
    }
}
