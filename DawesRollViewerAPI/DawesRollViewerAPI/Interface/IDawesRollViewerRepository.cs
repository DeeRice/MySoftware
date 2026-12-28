using DawesRollViewerAPI.Model;
using Microsoft.AspNetCore.Mvc;

namespace DawesRollViewerAPI.Interface
{
    public interface IDawesRollViewerRepository
    {
        Task<Indian> GetIndianByID(int? IndianID);
        Task<Cherokee> GetCherokeeIndianByID(int? IndianID);
        Task<Choctaw> GetChoctawIndianByID(int? IndianID);
        Task<Chickasaw> GetChickasawIndianByID(int? IndianID);
        Task<Creek> GetCreekIndianByID(int? IndianID);
        Task<Seminole> GetSeminoleIndianByID(int? IndianID);
        Task<Catawba> GetCatawbaIndianByID(int? IndianID);
        Task<GuionMiller> GetGuionMillerIndianByID(int? IndianID);
        Task<List<Indian>> GetAllIndians();
        Task<List<Choctaw>> GetAllChoctawIndians();
        Task<List<Cherokee>> GetAllCherokeeIndians();
        Task<List<Creek>> GetAllCreekIndians();
        Task<List<Chickasaw>> GetAllChickasawIndians();
        Task<List<Seminole>> GetAllSeminoleIndians();
        Task<List<Catawba>> GetAllCatawbaIndians();
        Task<List<GuionMiller>> GetAllGuionMillerIndians();
    }
}
